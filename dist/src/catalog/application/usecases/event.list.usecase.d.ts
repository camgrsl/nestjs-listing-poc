import { EventAggregate } from '@/catalog/domain/aggregates/event.aggregate';
import type { EventRepository } from '@/catalog/domain/repositories/event.repo';
export interface ListEventsQuery {
    venueId?: string;
    artistId?: string;
    startDate?: Date;
    endDate?: Date;
    limit?: number;
    offset?: number;
}
export declare class ListEventsUseCase {
    private readonly eventRepository;
    constructor(eventRepository: EventRepository);
    execute(query?: ListEventsQuery): Promise<EventAggregate[]>;
}
