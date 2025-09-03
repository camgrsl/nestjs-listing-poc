import type { EventRepository } from '@/catalog/domain/repositories/event.repo';
import { EventAggregate } from '@/catalog/domain/aggregates/event.aggregate';
export declare class GetEventBySlugUseCase {
    private readonly eventRepository;
    constructor(eventRepository: EventRepository);
    execute(slug: string): Promise<EventAggregate>;
}
