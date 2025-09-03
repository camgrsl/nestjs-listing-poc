import { Injectable, Inject, NotFoundException } from '@nestjs/common';
import { EVENT_REPOSITORY } from '@/catalog/domain/repositories/event.repo';
import type { EventRepository } from '@/catalog/domain/repositories/event.repo';
import { EventAggregate } from '@/catalog/domain/aggregates/event.aggregate';

@Injectable()
export class GetEventBySlugUseCase {
  constructor(
    @Inject(EVENT_REPOSITORY)
    private readonly eventRepository: EventRepository,
  ) {}

  async execute(slug: string): Promise<EventAggregate> {
    if (!slug?.trim()) {
      throw new Error('Event slug is required');
    }

    const event = await this.eventRepository.findBySlug(slug.trim());
    
    if (!event) {
      throw new NotFoundException(`Event with slug "${slug}" not found`);
    }

    return event;
  }
}
