import { Inject, Injectable } from '@nestjs/common';
import { VenueAggregate } from '@/catalog/domain/aggregates/venue.aggregate';
import type { VenueRepository, VenueSearchCriteria } from '@/catalog/domain/repositories/venue.repo';
import { VENUE_REPOSITORY } from '@/catalog/domain/repositories/venue.repo';

export interface ListVenuesQuery {
  name?: string;
  city?: string;
  countryCode?: string;
  limit?: number;
  offset?: number;
}

@Injectable()
export class ListVenuesUseCase {
  constructor(
    @Inject(VENUE_REPOSITORY)
    private readonly venueRepository: VenueRepository,
  ) {}

  async execute(query: ListVenuesQuery = {}): Promise<VenueAggregate[]> {
    const criteria: VenueSearchCriteria = {
      name: query.name,
      city: query.city,
      countryCode: query.countryCode,
      limit: query.limit || 50,
      offset: query.offset || 0,
    };

    return await this.venueRepository.findMany(criteria);
  }
}
