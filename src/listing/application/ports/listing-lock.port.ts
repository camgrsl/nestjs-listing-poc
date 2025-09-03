import { Uuid } from '@/shared/value-objects/uuid.vo';

/**
 * ListingLockPort
 * 
 * Port interface for listing lock operations.
 * Defines the contract for acquiring, releasing, and managing listing reservations.
 */
export interface ListingLockPort {
  /**
   * Attempt to acquire a lock on a listing for a specific customer
   */
  acquireLock(listingId: Uuid, customerId: string, durationMinutes?: number): Promise<boolean>;

  /**
   * Release a lock if it belongs to the specified customer
   */
  releaseLock(listingId: Uuid, customerId: string): Promise<boolean>;

  /**
   * Check if a listing is currently locked
   */
  isLocked(listingId: Uuid): Promise<boolean>;

  /**
   * Get the customer who has locked the listing
   */
  getLocker(listingId: Uuid): Promise<string | null>;

  /**
   * Check if a specific customer has locked the listing
   */
  isLockedBy(listingId: Uuid, customerId: string): Promise<boolean>;

  /**
   * Get remaining TTL for a lock in seconds
   */
  getLockTTL(listingId: Uuid): Promise<number>;

  /**
   * Extend an existing lock if it belongs to the customer
   */
  extendLock(listingId: Uuid, customerId: string, additionalMinutes: number): Promise<boolean>;

  /**
   * Get all listings locked by a specific customer
   */
  getCustomerLocks(customerId: string): Promise<string[]>;
}

export const LISTING_LOCK_PORT = Symbol('ListingLockPort');
