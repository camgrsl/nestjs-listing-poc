import { IEvent } from '@nestjs/cqrs';
import { Uuid } from '@/shared/value-objects/uuid.vo';
export declare class VenueCityUpdatedEvent implements IEvent {
    readonly venueId: Uuid;
    readonly oldCity: string | undefined;
    readonly newCity: string;
    constructor(venueId: Uuid, oldCity: string | undefined, newCity: string);
}
