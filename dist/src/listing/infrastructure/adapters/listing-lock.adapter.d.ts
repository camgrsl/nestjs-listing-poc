import { Uuid } from '@/shared/value-objects/uuid.vo';
import type { ListingLockPort } from '@/listing/application/ports/listing-lock.port';
import { ListingLockService } from '@/listing/infrastructure/redis/listing-lock.service';
export declare class ListingLockAdapter implements ListingLockPort {
    private readonly listingLockService;
    constructor(listingLockService: ListingLockService);
    acquireLock(listingId: Uuid, customerId: string, durationMinutes?: number): Promise<boolean>;
    releaseLock(listingId: Uuid, customerId: string): Promise<boolean>;
    isLocked(listingId: Uuid): Promise<boolean>;
    getLocker(listingId: Uuid): Promise<string | null>;
    isLockedBy(listingId: Uuid, customerId: string): Promise<boolean>;
    getLockTTL(listingId: Uuid): Promise<number>;
    extendLock(listingId: Uuid, customerId: string, additionalMinutes: number): Promise<boolean>;
    getCustomerLocks(customerId: string): Promise<string[]>;
}
