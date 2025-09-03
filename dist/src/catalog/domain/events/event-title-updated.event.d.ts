import { IEvent } from '@nestjs/cqrs';
import { Uuid } from '@/shared/value-objects/uuid.vo';
export declare class EventTitleUpdatedEvent implements IEvent {
    readonly eventId: Uuid;
    readonly oldTitle: string;
    readonly newTitle: string;
    constructor(eventId: Uuid, oldTitle: string, newTitle: string);
}
