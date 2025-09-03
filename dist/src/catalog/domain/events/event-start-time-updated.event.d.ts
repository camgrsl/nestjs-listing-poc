import { IEvent } from '@nestjs/cqrs';
import { Uuid } from '@/shared/value-objects/uuid.vo';
export declare class EventStartTimeUpdatedEvent implements IEvent {
    readonly eventId: Uuid;
    readonly oldStartsAt: Date | undefined;
    readonly newStartsAt: Date;
    constructor(eventId: Uuid, oldStartsAt: Date | undefined, newStartsAt: Date);
}
