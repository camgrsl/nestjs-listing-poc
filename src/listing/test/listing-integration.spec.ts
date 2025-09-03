import { Test, TestingModule } from '@nestjs/testing';
import { ConfigModule } from '@nestjs/config';
import { CqrsModule, EventBus } from '@nestjs/cqrs';
import { RedisModule } from '@/shared/infrastructure/redis/redis.module';
import { CatalogModule } from '@/catalog/catalog.module';
import { ListingModule } from '@/listing/listing.module';

// Domain
import { TicketAggregate } from '@/listing/domain/aggregates/ticket.aggregate';
import { ListingAggregate } from '@/listing/domain/aggregates/listing.aggregate';
import { TicketListedEvent } from '@/listing/domain/events/ticket-listed.event';
import { Uuid } from '@/shared/value-objects/uuid.vo';
import { Price } from '@/shared/value-objects/price.vo';

// Services
import { ListingRepository, LISTING_REPOSITORY } from '@/listing/domain/repositories/listing.repo';
import { ListingLockService } from '@/listing/infrastructure/redis/listing-lock.service';
import { TicketListedHandler } from '@/listing/application/handlers/ticket-listed.handler';
import { ReserveListingUseCase } from '@/listing/application/usecases/listing.reserve.usecase';

// Mock Catalog Client
import { CatalogClient } from '@/catalog/interfaces/client/catalog.client';

describe('Listing Integration Test', () => {
  let module: TestingModule;
  let listingRepository: ListingRepository;
  let listingLockService: ListingLockService;
  let ticketListedHandler: TicketListedHandler;
  let reserveListingUseCase: ReserveListingUseCase;
  let catalogClient: CatalogClient;

  // Test data
  const ticketId = Uuid.generate();
  const eventId = Uuid.generate();
  const venueId = Uuid.generate();
  const sellerId = Uuid.generate();
  const customerId = 'customer-123';

  const mockEventDto = {
    id: eventId.value,
    title: 'Test Concert',
    slug: 'test-concert',
    startsAt: new Date('2024-12-31T20:00:00Z'),
    venueId: venueId.value,
  };

  const mockVenueDto = {
    id: venueId.value,
    name: 'Test Arena',
    address: '123 Test St',
    city: 'Test City',
    capacity: 50000,
  };

  beforeAll(async () => {
    module = await Test.createTestingModule({
      imports: [
        ConfigModule.forRoot({
          isGlobal: true,
          envFilePath: '.env.test',
        }),
        CqrsModule.forRoot(),
        RedisModule,
        CatalogModule,
        ListingModule,
      ],
    }).compile();

    // Get services
    eventBus = module.get<EventBus>(EventBus);
    listingRepository = module.get<ListingRepository>(LISTING_REPOSITORY);
    listingLockService = module.get<ListingLockService>(ListingLockService);
    ticketListedHandler = module.get<TicketListedHandler>(TicketListedHandler);
    reserveListingUseCase = module.get<ReserveListingUseCase>(ReserveListingUseCase);
    catalogClient = module.get<CatalogClient>(CatalogClient);

    // Mock catalog client responses
    jest.spyOn(catalogClient, 'getEventById').mockResolvedValue(mockEventDto);
    jest.spyOn(catalogClient, 'getVenueById').mockResolvedValue(mockVenueDto);

    await module.init();
  });

  afterAll(async () => {
    await module.close();
  });

  beforeEach(async () => {
    // Clean up any existing data
    try {
      await listingRepository.delete(ticketId);
      await listingLockService.releaseLock(ticketId, customerId);
    } catch (error) {
      // Ignore cleanup errors
    }
  });

  describe('Complete Ticket-to-Listing Flow', () => {
    it('should create ticket, emit listed event, handle event, and create cached listing', async () => {
      // Step 1: Create a ticket aggregate
      const ticket = TicketAggregate.create(
        ticketId,
        eventId,
        'VIP',
        Price.create(100, 'USD'),
        Price.create(150, 'USD'),
        'USD',
        sellerId
      );

      expect(ticket.getId()).toEqual(ticketId);
      expect(ticket.getStatus().value).toBe('uploaded');

      // Step 2: List the ticket (this should emit TicketListedEvent)
      ticket.list();
      expect(ticket.getStatus().value).toBe('listed');

      // Get the emitted events
      const events = ticket.getUncommittedEvents();
      expect(events).toHaveLength(2); // TicketCreatedEvent + TicketListedEvent
      
      const ticketListedEvent = events.find(event => event instanceof TicketListedEvent) as TicketListedEvent;
      expect(ticketListedEvent).toBeDefined();
      expect(ticketListedEvent.ticketId).toEqual(ticketId);
      expect(ticketListedEvent.eventId).toEqual(eventId);

      // Step 3: Handle the TicketListedEvent (this should create and cache the listing)
      await ticketListedHandler.handle(ticketListedEvent);

      // Step 4: Verify the listing was created and cached in Redis
      const cachedListing = await listingRepository.findById(ticketId);
      expect(cachedListing).toBeDefined();
      expect(cachedListing!.getId()).toEqual(ticketId);
      expect(cachedListing!.getEventInfo().title).toBe('Test Concert');
      expect(cachedListing!.getVenueInfo()!.name).toBe('Test Arena');
      expect(cachedListing!.getTicketInfo().listingPrice.amount).toBe(150);


      // Step 5: Verify the listing exists in Redis
      const exists = await listingRepository.exists(ticketId);
      expect(exists).toBe(true);

      console.log('✅ Complete ticket-to-listing flow test passed');
    });
  });

  describe('Listing Lock Management', () => {
    let listing: ListingAggregate;

    beforeEach(async () => {
      // Create a listing first
      const ticketListedEvent = new TicketListedEvent(
        ticketId,
        eventId,
        'VIP',
        Price.create(100, 'USD'),
        Price.create(150, 'USD'),
        'USD',
        sellerId
      );

      await ticketListedHandler.handle(ticketListedEvent);
      listing = (await listingRepository.findById(ticketId))!;
      expect(listing).toBeDefined();
    });

    it('should handle listing reservation gracefully', async () => {
      // Step 1: Reserve the listing
      const reservationResult = await reserveListingUseCase.execute({
        listingId: ticketId.value,
        customerId: customerId,
        durationMinutes: 2, // Short duration for testing
      });

      expect(reservationResult.success).toBe(true);
      expect(reservationResult.listingId).toBe(ticketId.value);
      expect(reservationResult.customerId).toBe(customerId);
      expect(reservationResult.lockTTL).toBeGreaterThan(0);

      // Step 2: Verify the lock exists
      const isLocked = await listingLockService.isLocked(ticketId);
      expect(isLocked).toBe(true);

      const locker = await listingLockService.getLocker(ticketId);
      expect(locker).toBe(customerId);

      // Step 3: Verify lock ownership
      const isLockedByCustomer = await listingLockService.isLockedBy(ticketId, customerId);
      expect(isLockedByCustomer).toBe(true);

      const isLockedByOther = await listingLockService.isLockedBy(ticketId, 'other-customer');
      expect(isLockedByOther).toBe(false);

      // Step 4: Try to reserve again (should fail)
      const secondReservationResult = await reserveListingUseCase.execute({
        listingId: ticketId.value,
        customerId: 'other-customer',
        durationMinutes: 5,
      });

      expect(secondReservationResult.success).toBe(false);
      expect(secondReservationResult.message).toContain('already reserved');

      // Step 5: Release the lock manually
      const released = await listingLockService.releaseLock(ticketId, customerId);
      expect(released).toBe(true);

      // Step 6: Verify the lock is gone
      const isLockedAfterRelease = await listingLockService.isLocked(ticketId);
      expect(isLockedAfterRelease).toBe(false);

      console.log('✅ Listing reservation handling test passed');
    });

    it('should automatically release lock when TTL expires', async () => {
      // Step 1: Reserve with very short TTL (1 second)
      const lockAcquired = await listingLockService.acquireLock(ticketId, customerId, 1/60); // 1 second
      expect(lockAcquired).toBe(true);

      // Step 2: Verify lock exists immediately
      let isLocked = await listingLockService.isLocked(ticketId);
      expect(isLocked).toBe(true);

      let ttl = await listingLockService.getLockTTL(ticketId);
      expect(ttl).toBeGreaterThan(0);
      expect(ttl).toBeLessThanOrEqual(1);

      // Step 3: Wait for TTL to expire (2 seconds to be safe)
      await new Promise(resolve => setTimeout(resolve, 2000));

      // Step 4: Verify lock has automatically expired
      isLocked = await listingLockService.isLocked(ticketId);
      expect(isLocked).toBe(false);

      const lockerAfterExpiry = await listingLockService.getLocker(ticketId);
      expect(lockerAfterExpiry).toBeNull();

      ttl = await listingLockService.getLockTTL(ticketId);
      expect(ttl).toBeLessThanOrEqual(0); // -1 for non-existent key, -2 for key without TTL

      // Step 5: Verify we can acquire a new lock after expiry
      const newLockAcquired = await listingLockService.acquireLock(ticketId, 'new-customer', 5);
      expect(newLockAcquired).toBe(true);

      // Clean up
      await listingLockService.releaseLock(ticketId, 'new-customer');

      console.log('✅ Automatic lock expiry test passed');
    });

    it('should handle concurrent lock attempts correctly', async () => {
      // Step 1: Attempt multiple concurrent lock acquisitions
      const lockPromises = [
        listingLockService.acquireLock(ticketId, 'customer-1', 5),
        listingLockService.acquireLock(ticketId, 'customer-2', 5),
        listingLockService.acquireLock(ticketId, 'customer-3', 5),
      ];

      const results = await Promise.all(lockPromises);

      // Step 2: Only one should succeed
      const successCount = results.filter(result => result === true).length;
      expect(successCount).toBe(1);

      const failureCount = results.filter(result => result === false).length;
      expect(failureCount).toBe(2);

      // Step 3: Verify only one customer has the lock
      const isLocked = await listingLockService.isLocked(ticketId);
      expect(isLocked).toBe(true);

      const locker = await listingLockService.getLocker(ticketId);
      expect(['customer-1', 'customer-2', 'customer-3']).toContain(locker);

      // Clean up
      if (locker) {
        await listingLockService.releaseLock(ticketId, locker);
      }

      console.log('✅ Concurrent lock attempts test passed');
    });

    it('should extend lock duration correctly', async () => {
      // Step 1: Acquire initial lock
      const lockAcquired = await listingLockService.acquireLock(ticketId, customerId, 2); // 2 minutes
      expect(lockAcquired).toBe(true);

      // Step 2: Get initial TTL
      const initialTTL = await listingLockService.getLockTTL(ticketId);
      expect(initialTTL).toBeGreaterThan(100); // Should be around 120 seconds

      // Step 3: Extend the lock
      const extended = await listingLockService.extendLock(ticketId, customerId, 3); // Add 3 minutes
      expect(extended).toBe(true);

      // Step 4: Verify TTL increased
      const extendedTTL = await listingLockService.getLockTTL(ticketId);
      expect(extendedTTL).toBeGreaterThan(initialTTL);
      expect(extendedTTL).toBeGreaterThan(250); // Should be around 300+ seconds

      // Step 5: Try to extend with wrong customer (should fail)
      const wrongExtension = await listingLockService.extendLock(ticketId, 'wrong-customer', 1);
      expect(wrongExtension).toBe(false);

      // Clean up
      await listingLockService.releaseLock(ticketId, customerId);

      console.log('✅ Lock extension test passed');
    });
  });

  describe('Error Handling', () => {
    it('should handle missing event gracefully', async () => {
      // Mock catalog client to return null
      jest.spyOn(catalogClient, 'getEventById').mockResolvedValueOnce(null);

      const ticketListedEvent = new TicketListedEvent(
        ticketId,
        Uuid.generate(), // Non-existent event
        'VIP',
        Price.create(100, 'USD'),
        Price.create(150, 'USD'),
        'USD',
        sellerId
      );

      // Should not throw, but should log error and not create listing
      await expect(ticketListedHandler.handle(ticketListedEvent)).resolves.not.toThrow();

      // Verify no listing was created
      const listing = await listingRepository.findById(ticketId);
      expect(listing).toBeNull();

      console.log('✅ Missing event error handling test passed');
    });

    it('should handle lock release for non-existent lock gracefully', async () => {
      // Try to release a lock that doesn't exist
      const released = await listingLockService.releaseLock(ticketId, customerId);
      expect(released).toBe(true); // Should return true (considered successful)

      console.log('✅ Non-existent lock release test passed');
    });
  });
});
