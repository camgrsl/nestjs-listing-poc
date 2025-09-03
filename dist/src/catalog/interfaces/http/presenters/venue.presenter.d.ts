import { VenueAggregate } from '@/catalog/domain/aggregates/venue.aggregate';
export declare class VenuePresenter {
    id: string;
    name: string;
    address?: string;
    city?: string;
    capacity?: number;
    countryCode?: string;
    constructor(venue: VenueAggregate);
    static fromAggregate(venue: VenueAggregate): VenuePresenter;
    static fromAggregates(venues: VenueAggregate[]): VenuePresenter[];
}
