import { AggregateRoot } from '@nestjs/cqrs';
import { Uuid } from '@/shared/value-objects/uuid.vo';
import { Price } from '@/shared/value-objects/price.vo';
import { TicketStatus } from '@/listing/domain/value-objects/ticket-status.vo';
export interface EventInfo {
    id: string;
    title: string;
    slug: string;
    startsAt: Date;
}
export interface VenueInfo {
    id: string;
    name: string;
    address: string;
    city: string;
    capacity: number;
    countryCode: string;
}
export interface TicketInfo {
    id: string;
    type: string;
    faceValue: Price;
    listingPrice: Price;
    currency: string;
    sellerId: string;
    status: TicketStatus;
}
export declare class ListingAggregate extends AggregateRoot {
    private readonly _id;
    private readonly _eventInfo;
    private readonly _venueInfo;
    private readonly _ticketInfo;
    private readonly _createdAt;
    private _updatedAt;
    private constructor();
    static create(ticketId: Uuid, eventInfo: EventInfo, venueInfo: VenueInfo | undefined, ticketInfo: TicketInfo): ListingAggregate;
    static fromJSON(data: any): ListingAggregate;
    get id(): Uuid;
    get eventInfo(): EventInfo;
    get venueInfo(): VenueInfo;
    get ticketInfo(): TicketInfo;
    get createdAt(): Date;
    get updatedAt(): Date;
    canBeReserved(): boolean;
    reserve(customerId: string, durationMinutes?: number): void;
    toJSON(): Record<string, any>;
}
