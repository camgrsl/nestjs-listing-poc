import { Injectable, Inject } from '@nestjs/common';
import { Uuid } from '@/shared/value-objects/uuid.vo';
import type { ListingRepository } from '@/listing/domain/repositories/listing.repo';
import { LISTING_REPOSITORY } from '@/listing/domain/repositories/listing.repo';
import type { ListingLockPort } from '@/listing/application/ports/listing-lock.port';
import { LISTING_LOCK_PORT } from '@/listing/application/ports/listing-lock.port';

export interface ReserveListingCommand {
  listingId: string;
  customerId: string;
  durationMinutes?: number;
}

export interface ReserveListingResult {
  success: boolean;
  listingId: string;
  customerId: string;
  lockTTL?: number;
  message?: string;
}

/**
 * ReserveListingUseCase
 * 
 * Handles listing reservation using separate Redis lock database.
 */
@Injectable()
export class ReserveListingUseCase {
  constructor(
    @Inject(LISTING_REPOSITORY)
    private readonly listingRepository: ListingRepository,
    @Inject(LISTING_LOCK_PORT)
    private readonly listingLockPort: ListingLockPort,
  ) {}

  async execute(command: ReserveListingCommand): Promise<ReserveListingResult> {
    const listingId = Uuid.create(command.listingId);

    try {
      // Load listing from Redis to verify it exists and can be reserved
      const listing = await this.listingRepository.findById(listingId);
      if (!listing) {
        return {
          success: false,
          listingId: command.listingId,
          customerId: command.customerId,
          message: 'Listing not found'
        };
      }

      // Check if listing can be reserved based on ticket status
      if (!listing.canBeReserved()) {
        return {
          success: false,
          listingId: command.listingId,
          customerId: command.customerId,
          message: 'Listing cannot be reserved (ticket not listed)'
        };
      }

      // Attempt to acquire lock in separate Redis database
      const lockAcquired = await this.listingLockPort.acquireLock(
        listingId, 
        command.customerId, 
        command.durationMinutes || 15
      );

      if (!lockAcquired) {
        return {
          success: false,
          listingId: command.listingId,
          customerId: command.customerId,
          message: 'Listing is already reserved by another customer'
        };
      }

      // Reserve the listing through the aggregate (this records the domain event)
      listing.reserve(command.customerId, command.durationMinutes || 15);
      
      // Save the listing (this publishes the recorded domain events)
      await this.listingRepository.save(listing);

      // Get lock TTL for response
      const lockTTL = await this.listingLockPort.getLockTTL(listingId);

      return {
        success: true,
        listingId: command.listingId,
        customerId: command.customerId,
        lockTTL,
        message: 'Listing reserved successfully'
      };

    } catch (error) {
      return {
        success: false,
        listingId: command.listingId,
        customerId: command.customerId,
        message: error instanceof Error ? error.message : 'Reservation failed'
      };
    }
  }
}
