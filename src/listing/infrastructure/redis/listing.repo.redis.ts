import { Injectable, Inject } from '@nestjs/common';
import { EventPublisher } from '@nestjs/cqrs';
import { Uuid } from '@/shared/value-objects/uuid.vo';
import { ListingAggregate } from '@/listing/domain/aggregates/listing.aggregate';
import { ListingRepository, FindByEventOptions } from '@/listing/domain/repositories/listing.repo';
import { REDIS_CLIENT } from '@/shared/infrastructure/redis/redis.module';
import { BaseRepository } from '@/shared/infrastructure/repositories/base.repository';
import Redis from 'ioredis';

@Injectable()
export class RedisListingRepository extends BaseRepository<ListingAggregate> implements ListingRepository {
  private readonly LISTING_KEY_PREFIX = 'listing:';
  private readonly EVENT_LIST_SET_PREFIX = 'event:'; // event:{eventId}:listings (SET)
  private readonly EVENT_LIST_BY_PRICE_PREFIX = 'event:'; // event:{eventId}:listings:by_price (ZSET)
  private readonly EVENT_LIST_BY_TIME_PREFIX = 'event:'; // event:{eventId}:listings:by_time (ZSET)

  constructor(
    @Inject(REDIS_CLIENT)
    private readonly redis: Redis,
    eventPublisher: EventPublisher,
  ) {
    super(eventPublisher);
  }

  private getRedisKey(id: Uuid): string {
    return `${this.LISTING_KEY_PREFIX}${id.value}`;
  }

  async save(listing: ListingAggregate): Promise<void> {
    await this.saveAndPublishEvents(listing);
  }

  protected async performSave(listing: ListingAggregate): Promise<void> {
    const key = this.getRedisKey(listing.getId());
    const data = listing.toJSON();

    const eventId = listing.getEventInfo().id;
    const listingId = listing.getId().value;
    const price = listing.getTicketInfo().listingPrice.amount;
    const updatedAt = Math.floor(new Date(data.updatedAt).getTime() / 1000);

    // Keys for indices
    const setKey = `${this.EVENT_LIST_SET_PREFIX}${eventId}:listings`;
    const zPriceKey = `${this.EVENT_LIST_BY_PRICE_PREFIX}${eventId}:listings:by_price`;
    const zTimeKey = `${this.EVENT_LIST_BY_TIME_PREFIX}${eventId}:listings:by_time`;

    try {
      const pipe = this.redis.pipeline();
      pipe.call('JSON.SET', key, '$', JSON.stringify(data));
      pipe.sadd(setKey, listingId);
      pipe.zadd(zPriceKey, price, listingId);
      pipe.zadd(zTimeKey, updatedAt, listingId);
      await pipe.exec();
    } catch (error) {
      throw new Error(`Failed to save listing ${key}: ${error.message}`);
    }
  }

  async findById(id: Uuid): Promise<ListingAggregate | null> {
    const key = this.getRedisKey(id);

    try {
      const data = await this.redis.call('JSON.GET', key, '$') as string;
      if (!data || data === 'null') {
        return null;
      }
      
      const parsedArray = JSON.parse(data);
      const parsedData = Array.isArray(parsedArray) ? parsedArray[0] : parsedArray;
      
      return ListingAggregate.fromJSON(parsedData);
    } catch (error) {
      if (error.message?.includes('not found') || error.message?.includes('does not exist')) {
        return null;
      }
      throw new Error(`Failed to find listing ${key}: ${error.message}`);
    }
  }

  async delete(id: Uuid): Promise<void> {
    const key = this.getRedisKey(id);

    try {
      // Need to load to know eventId for index cleanup
      const data = await this.redis.call('JSON.GET', key, '$') as string;
      let eventId: string | null = null;
      if (data && data !== 'null') {
        const parsedArray = JSON.parse(data);
        const parsedData = Array.isArray(parsedArray) ? parsedArray[0] : parsedArray;
        eventId = parsedData?.eventInfo?.id ?? null;
      }

      const pipe = this.redis.pipeline();
      pipe.call('JSON.DEL', key, '$');

      if (eventId) {
        const listingId = id.value;
        const setKey = `${this.EVENT_LIST_SET_PREFIX}${eventId}:listings`;
        const zPriceKey = `${this.EVENT_LIST_BY_PRICE_PREFIX}${eventId}:listings:by_price`;
        const zTimeKey = `${this.EVENT_LIST_BY_TIME_PREFIX}${eventId}:listings:by_time`;
        pipe.srem(setKey, listingId);
        pipe.zrem(zPriceKey, listingId);
        pipe.zrem(zTimeKey, listingId);
      }

      await pipe.exec();
    } catch (error) {
      throw new Error(`Failed to delete listing ${key}: ${error.message}`);
    }
  }

  async exists(id: Uuid): Promise<boolean> {
    const key = this.getRedisKey(id);

    try {
      const result = await this.redis.call('JSON.TYPE', key, '$') as string;
      return result !== null && result !== 'null';
    } catch (error) {
      return false;
    }
  }

  async findByEventId(eventId: Uuid, options: FindByEventOptions = {}): Promise<ListingAggregate[]> {
    const sort = options.sort ?? 'price_asc';
    const offset = options.offset ?? 0;
    const limit = options.limit ?? 50;

    const zPriceKey = `${this.EVENT_LIST_BY_PRICE_PREFIX}${eventId.value}:listings:by_price`;
    const zTimeKey = `${this.EVENT_LIST_BY_TIME_PREFIX}${eventId.value}:listings:by_time`;

    let ids: string[] = [];
    try {
      switch (sort) {
        case 'price_asc':
          ids = (await this.redis.zrange(zPriceKey, offset, offset + limit - 1)) as unknown as string[];
          break;
        case 'price_desc':
          ids = (await this.redis.zrevrange(zPriceKey, offset, offset + limit - 1)) as unknown as string[];
          break;
        case 'time_asc':
          ids = (await this.redis.zrange(zTimeKey, offset, offset + limit - 1)) as unknown as string[];
          break;
        case 'time_desc':
          ids = (await this.redis.zrevrange(zTimeKey, offset, offset + limit - 1)) as unknown as string[];
          break;
        default:
          ids = (await this.redis.zrange(zPriceKey, offset, offset + limit - 1)) as unknown as string[];
      }

      if (ids.length === 0) {
        return [];
      }

      const pipe = this.redis.pipeline();
      for (const idStr of ids) {
        pipe.call('JSON.GET', `${this.LISTING_KEY_PREFIX}${idStr}`, '$');
      }
      const results = await pipe.exec();
      if (!results) {
        return [];
      }

      const listings: ListingAggregate[] = [];
      for (const [, json] of results) {
        if (!json || json === 'null') continue;
        const parsedArray = JSON.parse(json as string);
        const parsedData = Array.isArray(parsedArray) ? parsedArray[0] : parsedArray;
        listings.push(ListingAggregate.fromJSON(parsedData));
      }
      return listings;
    } catch (error) {
      throw new Error(`Failed to find listings for event ${eventId.value}: ${error.message}`);
    }
  }

  async countByEventId(eventId: Uuid): Promise<number> {
    const setKey = `${this.EVENT_LIST_SET_PREFIX}${eventId.value}:listings`;
    try {
      const count = await this.redis.scard(setKey);
      return typeof count === 'number' ? count : parseInt(String(count), 10);
    } catch (error) {
      throw new Error(`Failed to count listings for event ${eventId.value}: ${error.message}`);
    }
  }
}
