import { CreateVenueUseCase } from '@/catalog/application/usecases/venue.create.usecase';
import { CreateVenueRequest } from './requests/create-venue.request';
export declare class VenueCommandController {
    private readonly createVenueUseCase;
    constructor(createVenueUseCase: CreateVenueUseCase);
    createVenue(request: CreateVenueRequest): Promise<{
        id: string;
    }>;
}
