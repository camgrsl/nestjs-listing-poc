import type { EventRepository } from '@/catalog/domain/repositories/event.repo';
export interface CreateEventCommand {
    title: string;
    startsAt?: Date;
    venueId?: string;
    artistIds?: string[];
}
export declare class CreateEventUseCase {
    private readonly eventRepository;
    constructor(eventRepository: EventRepository);
    execute(command: CreateEventCommand): Promise<string>;
}
