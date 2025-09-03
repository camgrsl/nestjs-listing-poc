import { IEvent } from '@nestjs/cqrs';
import { Uuid } from '@/shared/value-objects/uuid.vo';
import { Price } from '@/shared/value-objects/price.vo';
export declare class TicketCreatedEvent implements IEvent {
    readonly ticketId: Uuid;
    readonly eventId: Uuid;
    readonly type: string;
    readonly faceValue: Price;
    readonly listingPrice: Price;
    readonly currency: string;
    readonly sellerId: Uuid;
    readonly occurredAt: Date;
    constructor(ticketId: Uuid, eventId: Uuid, type: string, faceValue: Price, listingPrice: Price, currency: string, sellerId: Uuid, occurredAt?: Date);
    static readonly eventName = "ticket.created";
    getEventName(): string;
    toJSON(): Record<string, any>;
    static fromJSON(data: Record<string, any>): TicketCreatedEvent;
}
