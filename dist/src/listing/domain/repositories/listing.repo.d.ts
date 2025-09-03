import { Uuid } from '@/shared/value-objects/uuid.vo';
import { ListingAggregate } from '@/listing/domain/aggregates/listing.aggregate';
export type ListingSort = 'price_asc' | 'price_desc' | 'time_asc' | 'time_desc';
export interface FindByEventOptions {
    sort?: ListingSort;
    offset?: number;
    limit?: number;
}
export interface ListingRepository {
    save(listing: ListingAggregate): Promise<void>;
    findById(id: Uuid): Promise<ListingAggregate | null>;
    delete(id: Uuid): Promise<void>;
    exists(id: Uuid): Promise<boolean>;
    findByEventId(eventId: Uuid, options?: FindByEventOptions): Promise<ListingAggregate[]>;
    countByEventId(eventId: Uuid): Promise<number>;
}
export declare const LISTING_REPOSITORY: unique symbol;
