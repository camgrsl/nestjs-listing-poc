import { Uuid } from '@/shared/value-objects/uuid.vo';
export interface ListingLockPort {
    acquireLock(listingId: Uuid, customerId: string, durationMinutes?: number): Promise<boolean>;
    releaseLock(listingId: Uuid, customerId: string): Promise<boolean>;
    isLocked(listingId: Uuid): Promise<boolean>;
    getLocker(listingId: Uuid): Promise<string | null>;
    isLockedBy(listingId: Uuid, customerId: string): Promise<boolean>;
    getLockTTL(listingId: Uuid): Promise<number>;
    extendLock(listingId: Uuid, customerId: string, additionalMinutes: number): Promise<boolean>;
    getCustomerLocks(customerId: string): Promise<string[]>;
}
export declare const LISTING_LOCK_PORT: unique symbol;
