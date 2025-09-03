import { VenueAggregate } from '@/catalog/domain/aggregates/venue.aggregate';
import type { VenueRepository } from '@/catalog/domain/repositories/venue.repo';
export declare class GetVenueUseCase {
    private readonly venueRepository;
    constructor(venueRepository: VenueRepository);
    execute(venueId: string): Promise<VenueAggregate>;
}
