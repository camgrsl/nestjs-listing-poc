import { Uuid } from '@/shared/value-objects/uuid.vo';
export declare class VenueCountryCodeUpdatedEvent {
    readonly venueId: Uuid;
    readonly oldCountryCode: string | undefined;
    readonly newCountryCode: string | undefined;
    constructor(venueId: Uuid, oldCountryCode: string | undefined, newCountryCode: string | undefined);
}
