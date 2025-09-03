import { Inject, Injectable } from '@nestjs/common';
import { EventAggregate } from '@/catalog/domain/aggregates/event.aggregate';
import type { EventRepository, EventSearchCriteria } from '@/catalog/domain/repositories/event.repo';
import { EVENT_REPOSITORY } from '@/catalog/domain/repositories/event.repo';
import { Uuid } from '@/shared/value-objects/uuid.vo';

export interface ListEventsQuery {
  venueId?: string;
  artistId?: string;
  startDate?: Date;
  endDate?: Date;
  limit?: number;
  offset?: number;
}

@Injectable()
export class ListEventsUseCase {
  constructor(
    @Inject(EVENT_REPOSITORY)
    private readonly eventRepository: EventRepository,
  ) {}

  async execute(query: ListEventsQuery = {}): Promise<EventAggregate[]> {
    // Create venue ID if provided
    let venueId: Uuid | undefined;
    if (query.venueId) {
      venueId = Uuid.create(query.venueId);
    }

    // Create artist ID if provided
    let artistId: Uuid | undefined;
    if (query.artistId) {
      artistId = Uuid.create(query.artistId);
    }

    const criteria: EventSearchCriteria = {
      venueId: venueId,
      artistId: artistId,
      startDate: query.startDate,
      endDate: query.endDate,
      limit: query.limit || 50,
      offset: query.offset || 0,
    };

    return await this.eventRepository.findMany(criteria);
  }
}
