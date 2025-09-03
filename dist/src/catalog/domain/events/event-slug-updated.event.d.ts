import { IEvent } from '@nestjs/cqrs';
import { Uuid } from '@/shared/value-objects/uuid.vo';
export declare class EventSlugUpdatedEvent implements IEvent {
    readonly eventId: Uuid;
    readonly oldSlug: string;
    readonly newSlug: string;
    constructor(eventId: Uuid, oldSlug: string, newSlug: string);
}
