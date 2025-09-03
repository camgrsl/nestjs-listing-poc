import { VenueAggregate } from '@/catalog/domain/aggregates/venue.aggregate';
import type { VenueRepository } from '@/catalog/domain/repositories/venue.repo';
export interface ListVenuesQuery {
    name?: string;
    city?: string;
    countryCode?: string;
    limit?: number;
    offset?: number;
}
export declare class ListVenuesUseCase {
    private readonly venueRepository;
    constructor(venueRepository: VenueRepository);
    execute(query?: ListVenuesQuery): Promise<VenueAggregate[]>;
}
