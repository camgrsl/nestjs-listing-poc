import { IEvent } from '@nestjs/cqrs';
import { Uuid } from '@/shared/value-objects/uuid.vo';
export declare class VenueCreatedEvent implements IEvent {
    readonly venueId: Uuid;
    readonly name: string;
    readonly address?: string | undefined;
    readonly city?: string | undefined;
    readonly capacity?: number | undefined;
    readonly countryCode?: string | undefined;
    constructor(venueId: Uuid, name: string, address?: string | undefined, city?: string | undefined, capacity?: number | undefined, countryCode?: string | undefined);
}
