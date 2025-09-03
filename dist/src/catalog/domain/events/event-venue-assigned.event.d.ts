import { IEvent } from '@nestjs/cqrs';
import { Uuid } from '@/shared/value-objects/uuid.vo';
export declare class EventVenueAssignedEvent implements IEvent {
    readonly eventId: Uuid;
    readonly venueId: Uuid;
    constructor(eventId: Uuid, venueId: Uuid);
}
