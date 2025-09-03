import type { VenueRepository } from '@/catalog/domain/repositories/venue.repo';
export interface CreateVenueCommand {
    name: string;
    address?: string;
    city?: string;
    capacity?: number;
    countryCode?: string;
}
export declare class CreateVenueUseCase {
    private readonly venueRepository;
    constructor(venueRepository: VenueRepository);
    execute(command: CreateVenueCommand): Promise<string>;
}
