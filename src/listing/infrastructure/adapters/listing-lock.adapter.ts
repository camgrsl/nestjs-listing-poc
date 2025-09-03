import { Injectable } from '@nestjs/common';
import { Uuid } from '@/shared/value-objects/uuid.vo';
import type { ListingLockPort } from '@/listing/application/ports/listing-lock.port';
import { ListingLockService } from '@/listing/infrastructure/redis/listing-lock.service';

/**
 * ListingLockAdapter
 * 
 * Infrastructure adapter that implements the ListingLockPort interface.
 * Delegates to the Redis-based ListingLockService for actual implementation.
 */
@Injectable()
export class ListingLockAdapter implements ListingLockPort {
  constructor(
    private readonly listingLockService: ListingLockService,
  ) {}

  async acquireLock(listingId: Uuid, customerId: string, durationMinutes: number = 15): Promise<boolean> {
    return this.listingLockService.acquireLock(listingId, customerId, durationMinutes);
  }

  async releaseLock(listingId: Uuid, customerId: string): Promise<boolean> {
    return this.listingLockService.releaseLock(listingId, customerId);
  }

  async isLocked(listingId: Uuid): Promise<boolean> {
    return this.listingLockService.isLocked(listingId);
  }

  async getLocker(listingId: Uuid): Promise<string | null> {
    return this.listingLockService.getLocker(listingId);
  }

  async isLockedBy(listingId: Uuid, customerId: string): Promise<boolean> {
    return this.listingLockService.isLockedBy(listingId, customerId);
  }

  async getLockTTL(listingId: Uuid): Promise<number> {
    return this.listingLockService.getLockTTL(listingId);
  }

  async extendLock(listingId: Uuid, customerId: string, additionalMinutes: number): Promise<boolean> {
    return this.listingLockService.extendLock(listingId, customerId, additionalMinutes);
  }

  async getCustomerLocks(customerId: string): Promise<string[]> {
    return this.listingLockService.getCustomerLocks(customerId);
  }
}
