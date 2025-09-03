import { Uuid } from '@/shared/value-objects/uuid.vo';
import Redis from 'ioredis';
export declare class ListingLockService {
    private readonly redis;
    private readonly DEFAULT_LOCK_DURATION;
    constructor(redis: Redis);
    acquireLock(listingId: Uuid, customerId: string, durationMinutes?: number): Promise<boolean>;
    releaseLock(listingId: Uuid, customerId: string): Promise<boolean>;
    isLocked(listingId: Uuid): Promise<boolean>;
    getLocker(listingId: Uuid): Promise<string | null>;
    isLockedBy(listingId: Uuid, customerId: string): Promise<boolean>;
    getLockTTL(listingId: Uuid): Promise<number>;
    extendLock(listingId: Uuid, customerId: string, additionalMinutes: number): Promise<boolean>;
    getCustomerLocks(customerId: string): Promise<string[]>;
}
