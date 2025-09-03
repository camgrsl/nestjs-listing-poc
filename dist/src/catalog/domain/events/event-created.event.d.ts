import { IEvent } from '@nestjs/cqrs';
import { Uuid } from '@/shared/value-objects/uuid.vo';
export declare class EventCreatedEvent implements IEvent {
    readonly eventId: Uuid;
    readonly title: string;
    readonly startsAt?: Date | undefined;
    readonly venueId?: Uuid | undefined;
    readonly artistIds: Uuid[];
    constructor(eventId: Uuid, title: string, startsAt?: Date | undefined, venueId?: Uuid | undefined, artistIds?: Uuid[]);
}
