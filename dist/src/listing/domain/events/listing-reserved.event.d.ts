import { IEvent } from '@nestjs/cqrs';
import { Uuid } from '@/shared/value-objects/uuid.vo';
export declare class ListingReservedEvent implements IEvent {
    readonly listingId: Uuid;
    readonly customerId: string;
    readonly reservedUntil: Date;
    readonly occurredAt: Date;
    constructor(listingId: Uuid, customerId: string, reservedUntil: Date, occurredAt?: Date);
    static readonly eventName = "listing.reserved";
    getEventName(): string;
    toJSON(): Record<string, any>;
    static fromJSON(data: Record<string, any>): ListingReservedEvent;
}
