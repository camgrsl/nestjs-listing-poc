import { EventAggregate } from '@/catalog/domain/aggregates/event.aggregate';
import type { EventRepository } from '@/catalog/domain/repositories/event.repo';
export declare class GetEventUseCase {
    private readonly eventRepository;
    constructor(eventRepository: EventRepository);
    execute(eventId: string): Promise<EventAggregate>;
}
