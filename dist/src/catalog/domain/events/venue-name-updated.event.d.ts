import { IEvent } from '@nestjs/cqrs';
import { Uuid } from '@/shared/value-objects/uuid.vo';
export declare class VenueNameUpdatedEvent implements IEvent {
    readonly venueId: Uuid;
    readonly oldName: string;
    readonly newName: string;
    constructor(venueId: Uuid, oldName: string, newName: string);
}
