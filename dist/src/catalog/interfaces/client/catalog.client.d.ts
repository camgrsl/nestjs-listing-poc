import { GetEventUseCase } from '@/catalog/application/usecases/event.get.usecase';
import { GetEventBySlugUseCase } from '@/catalog/application/usecases/event.get-by-slug.usecase';
import { GetArtistUseCase } from '@/catalog/application/usecases/artist.get.usecase';
import { GetVenueUseCase } from '@/catalog/application/usecases/venue.get.usecase';
import { EventClientDto, ArtistClientDto, VenueClientDto } from './dto';
export declare class CatalogClient {
    private readonly getEventUseCase;
    private readonly getEventBySlugUseCase;
    private readonly getArtistUseCase;
    private readonly getVenueUseCase;
    constructor(getEventUseCase: GetEventUseCase, getEventBySlugUseCase: GetEventBySlugUseCase, getArtistUseCase: GetArtistUseCase, getVenueUseCase: GetVenueUseCase);
    getEventById(eventId: string): Promise<EventClientDto | null>;
    getEventBySlug(eventSlug: string): Promise<EventClientDto | null>;
    getArtistById(artistId: string): Promise<ArtistClientDto | null>;
    getVenueById(venueId: string): Promise<VenueClientDto | null>;
    private mapEventToDto;
    private mapArtistToDto;
    private mapVenueToDto;
}
