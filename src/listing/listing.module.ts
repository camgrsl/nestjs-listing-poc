import { Module } from '@nestjs/common';
import { CqrsModule } from '@nestjs/cqrs';
import { CatalogModule } from '@/catalog/catalog.module';
import { RedisModule } from '@/shared/infrastructure/redis/redis.module';
import { ListingQueryController } from './interfaces/http/listings.query.controller';

// Use Cases
import { ReserveListingUseCase } from './application/usecases/listing.reserve.usecase';

// Event Handlers
import { TicketListedHandler } from './application/handlers/ticket-listed.handler';

// Infrastructure
import { RedisListingRepository } from './infrastructure/redis/listing.repo.redis';
import { ListingLockService } from './infrastructure/redis/listing-lock.service';
import { ListingLockAdapter } from './infrastructure/adapters/listing-lock.adapter';

// Repository Tokens
import { LISTING_REPOSITORY } from './domain/repositories/listing.repo';

// Port Tokens
import { LISTING_LOCK_PORT } from './application/ports/listing-lock.port';

/**
 * ListingModule
 * 
 * Bounded Context module for ticket listings with Redis-based persistence.
 * 
 * This module:
 * - Manages complete listings with event/venue/ticket data
 * - Handles listing reservations with Redis JSON storage
 * - Integrates with catalog BC for event/venue information
 * - Maintains listing marketplace business rules
 */
@Module({
  imports: [
    CqrsModule, // For CQRS support (commands, queries, events)
    CatalogModule, // For accessing catalog client
    RedisModule, // For Redis clients (main and lock)
  ],
  providers: [
    // Use Cases
    ReserveListingUseCase,
    
    // Event Handlers
    TicketListedHandler,
    
    // Infrastructure Services
    {
      provide: LISTING_REPOSITORY,
      useClass: RedisListingRepository,
    },
    ListingLockService,
    
    // Port-Adapter Wiring
    {
      provide: LISTING_LOCK_PORT,
      useClass: ListingLockAdapter,
    },
  ],
  controllers: [
    ListingQueryController,
  ],
  exports: [
    // Use cases for potential client interface
    ReserveListingUseCase,
  ],
})
export class ListingModule {}
