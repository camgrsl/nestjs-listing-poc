import { Injectable } from '@nestjs/common';
import { GetEventUseCase } from '@/catalog/application/usecases/event.get.usecase';
import { GetEventBySlugUseCase } from '@/catalog/application/usecases/event.get-by-slug.usecase';
import { GetArtistUseCase } from '@/catalog/application/usecases/artist.get.usecase';
import { GetVenueUseCase } from '@/catalog/application/usecases/venue.get.usecase';
import { EventAggregate } from '@/catalog/domain/aggregates/event.aggregate';
import { ArtistAggregate } from '@/catalog/domain/aggregates/artist.aggregate';
import { VenueAggregate } from '@/catalog/domain/aggregates/venue.aggregate';
import { EventClientDto, ArtistClientDto, VenueClientDto } from './dto';

/**
 * CatalogClient - Facade for cross-BC communication
 * 
 * This client exposes minimal operations for other bounded contexts
 * to interact with the catalog domain without tight coupling.
 * Returns DTOs to prevent domain object leakage across BC boundaries.
 */
@Injectable()
export class CatalogClient {
  constructor(
    private readonly getEventUseCase: GetEventUseCase,
    private readonly getEventBySlugUseCase: GetEventBySlugUseCase,
    private readonly getArtistUseCase: GetArtistUseCase,
    private readonly getVenueUseCase: GetVenueUseCase,
  ) {}

  /**
   * Get event by ID for cross-BC reads
   */
  async getEventById(eventId: string): Promise<EventClientDto | null> {
    try {
      const event = await this.getEventUseCase.execute(eventId);
      return event ? this.mapEventToDto(event) : null;
    } catch (error) {
      // Return null for not found instead of throwing
      // This allows other BCs to handle missing entities gracefully
      if (error.message?.includes('not found')) {
        return null;
      }
      throw error;
    }
  }

  /**
   * Get event by slug for cross-BC reads
   */
  async getEventBySlug(eventSlug: string): Promise<EventClientDto | null> {
    try {
      const event = await this.getEventBySlugUseCase.execute(eventSlug);
      return event ? this.mapEventToDto(event) : null;
    } catch (error) {
      if (error.message?.includes('not found')) {
        return null;
      }
      throw error;
    }
  }

  /**
   * Get artist by ID for cross-BC reads
   */
  async getArtistById(artistId: string): Promise<ArtistClientDto | null> {
    try {
      const artist = await this.getArtistUseCase.execute(artistId);
      return artist ? this.mapArtistToDto(artist) : null;
    } catch (error) {
      if (error.message?.includes('not found')) {
        return null;
      }
      throw error;
    }
  }

  /**
   * Get venue by ID for cross-BC reads
   */
  async getVenueById(venueId: string): Promise<VenueClientDto | null> {
    try {
      const venue = await this.getVenueUseCase.execute(venueId);
      return venue ? this.mapVenueToDto(venue) : null;
    } catch (error) {
      if (error.message?.includes('not found')) {
        return null;
      }
      throw error;
    }
  }

  /**
   * Private mapper methods to convert domain aggregates to DTOs
   */
  private mapEventToDto(event: EventAggregate): EventClientDto {
    return new EventClientDto(
      event.getId().value,
      event.getTitle(),
      event.getSlug(),
      event.getStartsAt(),
      event.getVenueId()?.value,
      event.getArtistIds().map(id => id.value),
    );
  }

  private mapArtistToDto(artist: ArtistAggregate): ArtistClientDto {
    return new ArtistClientDto(
      artist.getId().value,
      artist.getName(),
    );
  }

  private mapVenueToDto(venue: VenueAggregate): VenueClientDto {
    return new VenueClientDto(
      venue.getId().value,
      venue.getName(),
      venue.getAddress(),
      venue.getCity(),
      venue.getCapacity(),
      venue.getCountryCode(),
    );
  }
}
