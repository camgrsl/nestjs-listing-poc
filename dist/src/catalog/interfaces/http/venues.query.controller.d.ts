import { GetVenueUseCase } from '@/catalog/application/usecases/venue.get.usecase';
import { ListVenuesUseCase } from '@/catalog/application/usecases/venue.list.usecase';
import { VenuePresenter } from './presenters/venue.presenter';
export declare class VenuesQueryController {
    private readonly getVenueUseCase;
    private readonly listVenuesUseCase;
    constructor(getVenueUseCase: GetVenueUseCase, listVenuesUseCase: ListVenuesUseCase);
    getVenue(id: string): Promise<VenuePresenter>;
    listVenues(name?: string, city?: string, countryCode?: string, limit?: string, offset?: string): Promise<VenuePresenter[]>;
}
