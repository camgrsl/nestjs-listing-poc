import { IEvent } from '@nestjs/cqrs';
import { Uuid } from '@/shared/value-objects/uuid.vo';
import { Price } from '@/shared/value-objects/price.vo';
export declare class TicketListedEvent implements IEvent {
    readonly ticketId: Uuid;
    readonly eventId: Uuid;
    readonly type: string;
    readonly faceValue: Price;
    readonly listingPrice: Price;
    readonly currency: string;
    readonly sellerId: Uuid;
    readonly listedAt: Date;
    readonly occurredAt: Date;
    constructor(ticketId: Uuid, eventId: Uuid, type: string, faceValue: Price, listingPrice: Price, currency: string, sellerId: Uuid, listedAt?: Date, occurredAt?: Date);
    static readonly eventName = "ticket.listed";
    getEventName(): string;
    toJSON(): Record<string, any>;
    static fromJSON(data: Record<string, any>): TicketListedEvent;
}
