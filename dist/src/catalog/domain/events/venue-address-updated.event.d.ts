import { IEvent } from '@nestjs/cqrs';
import { Uuid } from '@/shared/value-objects/uuid.vo';
export declare class VenueAddressUpdatedEvent implements IEvent {
    readonly venueId: Uuid;
    readonly oldAddress: string | undefined;
    readonly newAddress: string;
    constructor(venueId: Uuid, oldAddress: string | undefined, newAddress: string);
}
