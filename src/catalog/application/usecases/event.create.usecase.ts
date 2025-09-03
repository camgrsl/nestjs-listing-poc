import { Inject, Injectable } from '@nestjs/common';
import { EventAggregate } from '@/catalog/domain/aggregates/event.aggregate';
import type { EventRepository } from '@/catalog/domain/repositories/event.repo';
import { EVENT_REPOSITORY } from '@/catalog/domain/repositories/event.repo';
import { Uuid } from '@/shared/value-objects/uuid.vo';

export interface CreateEventCommand {
  title: string;
  startsAt?: Date;
  venueId?: string;
  artistIds?: string[];
}

@Injectable()
export class CreateEventUseCase {
  constructor(
    @Inject(EVENT_REPOSITORY)
    private readonly eventRepository: EventRepository,
  ) {}

  async execute(command: CreateEventCommand): Promise<string> {
    // Create venue ID if provided
    let venueId: Uuid | undefined;
    if (command.venueId) {
      venueId = Uuid.create(command.venueId);
    }

    // Create artist IDs if provided
    const artistIds: Uuid[] = [];
    if (command.artistIds) {
      for (const artistIdStr of command.artistIds) {
        artistIds.push(Uuid.create(artistIdStr));
      }
    }

    const eventId = Uuid.generate();
    const event = EventAggregate.create(
      eventId,
      command.title,
      command.startsAt,
      venueId,
      artistIds,
    );

    await this.eventRepository.save(event);

    return eventId.value;
  }
}
