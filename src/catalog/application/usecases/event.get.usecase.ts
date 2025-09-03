import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { EventAggregate } from '@/catalog/domain/aggregates/event.aggregate';
import type { EventRepository } from '@/catalog/domain/repositories/event.repo';
import { EVENT_REPOSITORY } from '@/catalog/domain/repositories/event.repo';
import { Uuid } from '@/shared/value-objects/uuid.vo';

@Injectable()
export class GetEventUseCase {
  constructor(
    @Inject(EVENT_REPOSITORY)
    private readonly eventRepository: EventRepository,
  ) {}

  async execute(eventId: string): Promise<EventAggregate> {
    const eventIdUuid = Uuid.create(eventId);
    const event = await this.eventRepository.findById(eventIdUuid);
    
    if (!event) {
      throw new NotFoundException(`Event with ID ${eventId} not found`);
    }

    return event;
  }
}
