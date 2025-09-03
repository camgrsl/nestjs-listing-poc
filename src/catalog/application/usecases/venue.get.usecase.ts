import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { VenueAggregate } from '@/catalog/domain/aggregates/venue.aggregate';
import type { VenueRepository } from '@/catalog/domain/repositories/venue.repo';
import { VENUE_REPOSITORY } from '@/catalog/domain/repositories/venue.repo';
import { Uuid } from '@/shared/value-objects/uuid.vo';

@Injectable()
export class GetVenueUseCase {
  constructor(
    @Inject(VENUE_REPOSITORY)
    private readonly venueRepository: VenueRepository,
  ) {}

  async execute(venueId: string): Promise<VenueAggregate> {
    const venueIdUuid = Uuid.create(venueId);
    const venue = await this.venueRepository.findById(venueIdUuid);
    
    if (!venue) {
      throw new NotFoundException(`Venue with ID ${venueId} not found`);
    }

    return venue;
  }
}
