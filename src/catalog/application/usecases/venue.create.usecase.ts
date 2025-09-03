import { Inject, Injectable } from '@nestjs/common';
import { VenueAggregate } from '@/catalog/domain/aggregates/venue.aggregate';
import type { VenueRepository } from '@/catalog/domain/repositories/venue.repo';
import { VENUE_REPOSITORY } from '@/catalog/domain/repositories/venue.repo';
import { Uuid } from '@/shared/value-objects/uuid.vo';

export interface CreateVenueCommand {
  name: string;
  address?: string;
  city?: string;
  capacity?: number;
  countryCode?: string;
}

@Injectable()
export class CreateVenueUseCase {
  constructor(
    @Inject(VENUE_REPOSITORY)
    private readonly venueRepository: VenueRepository,
  ) {}

  async execute(command: CreateVenueCommand): Promise<string> {
    const venueId = Uuid.generate();
    const venue = VenueAggregate.create(
      venueId,
      command.name,
      command.address,
      command.city,
      command.capacity,
      command.countryCode,
    );

    await this.venueRepository.save(venue);

    return venueId.value;
  }
}
