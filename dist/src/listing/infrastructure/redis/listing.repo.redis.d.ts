import { EventPublisher } from '@nestjs/cqrs';
import { Uuid } from '@/shared/value-objects/uuid.vo';
import { ListingAggregate } from '@/listing/domain/aggregates/listing.aggregate';
import { ListingRepository, FindByEventOptions } from '@/listing/domain/repositories/listing.repo';
import { BaseRepository } from '@/shared/infrastructure/repositories/base.repository';
import Redis from 'ioredis';
export declare class RedisListingRepository extends BaseRepository<ListingAggregate> implements ListingRepository {
    private readonly redis;
    private readonly LISTING_KEY_PREFIX;
    private readonly EVENT_LIST_SET_PREFIX;
    private readonly EVENT_LIST_BY_PRICE_PREFIX;
    private readonly EVENT_LIST_BY_TIME_PREFIX;
    constructor(redis: Redis, eventPublisher: EventPublisher);
    private getRedisKey;
    save(listing: ListingAggregate): Promise<void>;
    protected performSave(listing: ListingAggregate): Promise<void>;
    findById(id: Uuid): Promise<ListingAggregate | null>;
    delete(id: Uuid): Promise<void>;
    exists(id: Uuid): Promise<boolean>;
    findByEventId(eventId: Uuid, options?: FindByEventOptions): Promise<ListingAggregate[]>;
    countByEventId(eventId: Uuid): Promise<number>;
}
