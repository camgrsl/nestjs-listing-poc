import { IEvent } from '@nestjs/cqrs';
import { Uuid } from '@/shared/value-objects/uuid.vo';
export declare class VenueCapacityUpdatedEvent implements IEvent {
    readonly venueId: Uuid;
    readonly oldCapacity: number | undefined;
    readonly newCapacity: number;
    constructor(venueId: Uuid, oldCapacity: number | undefined, newCapacity: number);
}
