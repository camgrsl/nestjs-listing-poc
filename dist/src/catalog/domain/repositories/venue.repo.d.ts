import { VenueAggregate } from '@/catalog/domain/aggregates/venue.aggregate';
import { Uuid } from '@/shared/value-objects/uuid.vo';
export interface VenueRepository {
    save(venue: VenueAggregate): Promise<void>;
    findById(id: Uuid): Promise<VenueAggregate | null>;
    findMany(criteria?: VenueSearchCriteria): Promise<VenueAggregate[]>;
    delete(id: Uuid): Promise<void>;
}
export interface VenueSearchCriteria {
    name?: string;
    city?: string;
    countryCode?: string;
    limit?: number;
    offset?: number;
}
export declare const VENUE_REPOSITORY: unique symbol;
