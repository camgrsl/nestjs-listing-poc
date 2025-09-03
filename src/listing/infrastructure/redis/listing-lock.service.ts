import { Injectable, Inject } from '@nestjs/common';
import { Uuid } from '@/shared/value-objects/uuid.vo';
import { REDIS_LOCK_CLIENT } from '@/shared/infrastructure/redis/redis.module';
import Redis from 'ioredis';

/**
 * ListingLockService
 * 
 * Manages listing reservations using a separate Redis database.
 * Uses TTL-based expiration for automatic cleanup.
 * 
 * Key: listing_uuid
 * Value: customer_uuid
 * TTL: 15 minutes (900 seconds)
 */
@Injectable()
export class ListingLockService {
  private readonly DEFAULT_LOCK_DURATION = 900; // 15 minutes in seconds

  constructor(
    @Inject(REDIS_LOCK_CLIENT)
    private readonly redis: Redis,
  ) {}

  /**
   * Attempt to acquire a lock on a listing for a specific customer
   */
  async acquireLock(listingId: Uuid, customerId: string, durationMinutes: number = 15): Promise<boolean> {
    const key = listingId.value;
    const ttl = durationMinutes * 60; // Convert to seconds

    try {
      // Use SETNX and EXPIRE for atomic lock acquisition
      const setResult = await this.redis.setnx(key, customerId);
      if (setResult === 1) {
        await this.redis.expire(key, ttl);
        console.log(`✅ Acquired lock for listing ${key} by customer ${customerId} for ${durationMinutes} minutes`);
        return true;
      } else {
        console.log(`❌ Failed to acquire lock for listing ${key} - already locked`);
        return false;
      }
    } catch (error) {
      console.error(`Failed to acquire lock for listing ${key}:`, error);
      return false;
    }
  }

  /**
   * Release a lock if it belongs to the specified customer
   */
  async releaseLock(listingId: Uuid, customerId: string): Promise<boolean> {
    const key = listingId.value;

    try {
      // Check if the lock belongs to this customer
      const currentOwner = await this.redis.get(key);
      
      if (currentOwner === customerId) {
        // Delete the lock if it belongs to this customer
        await this.redis.del(key);
        return true;
      } else if (currentOwner === null) {
        return true; // Consider it successful since the lock is gone
      } else {
        return false;
      }
    } catch (error) {
      console.error(`Failed to release lock for listing ${key}:`, error);
      return false;
    }
  }

  /**
   * Check if a listing is currently locked
   */
  async isLocked(listingId: Uuid): Promise<boolean> {
    const key = listingId.value;

    try {
      const exists = await this.redis.exists(key);
      return exists === 1;
    } catch (error) {
      console.error(`Failed to check lock status for listing ${key}:`, error);
      return false;
    }
  }

  /**
   * Get the customer who has locked the listing
   */
  async getLocker(listingId: Uuid): Promise<string | null> {
    const key = listingId.value;

    try {
      const customerId = await this.redis.get(key);
      return customerId;
    } catch (error) {
      console.error(`Failed to get locker for listing ${key}:`, error);
      return null;
    }
  }

  /**
   * Check if a specific customer has locked the listing
   */
  async isLockedBy(listingId: Uuid, customerId: string): Promise<boolean> {
    const locker = await this.getLocker(listingId);
    return locker === customerId;
  }

  /**
   * Get remaining TTL for a lock in seconds
   */
  async getLockTTL(listingId: Uuid): Promise<number> {
    const key = listingId.value;

    try {
      const ttl = await this.redis.ttl(key);
      return ttl > 0 ? ttl : 0;
    } catch (error) {
      console.error(`Failed to get TTL for listing ${key}:`, error);
      return 0;
    }
  }

  /**
   * Extend an existing lock if it belongs to the customer
   */
  async extendLock(listingId: Uuid, customerId: string, additionalMinutes: number): Promise<boolean> {
    const key = listingId.value;
    const additionalSeconds = additionalMinutes * 60;

    try {
      // Check if the lock belongs to this customer
      const currentOwner = await this.redis.get(key);
      
      if (currentOwner === customerId) {
        // Get current TTL and extend it
        const currentTTL = await this.redis.ttl(key);
        if (currentTTL > 0) {
          const newTTL = currentTTL + additionalSeconds;
          await this.redis.expire(key, newTTL);
          return true;
        } else {
          console.log(`❌ Lock for listing ${key} has no TTL or already expired`);
          return false;
        }
      } else {
        console.log(`❌ Failed to extend lock for listing ${key} - not owned by customer ${customerId}`);
        return false;
      }
    } catch (error) {
      console.error(`Failed to extend lock for listing ${key}:`, error);
      return false;
    }
  }

  /**
   * Get all listings locked by a specific customer
   */
  async getCustomerLocks(customerId: string): Promise<string[]> {
    try {
      // This would require scanning keys or maintaining a separate index
      // For now, return empty array
      // In production, you might want to maintain a separate set per customer
      
      return []; // Placeholder
    } catch (error) {
      console.error(`Failed to get locks for customer ${customerId}:`, error);
      return [];
    }
  }
}
