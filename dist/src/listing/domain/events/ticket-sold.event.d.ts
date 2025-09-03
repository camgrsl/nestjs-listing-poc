import { IEvent } from '@nestjs/cqrs';
import { Uuid } from '@/shared/value-objects/uuid.vo';
import { Price } from '@/shared/value-objects/price.vo';
export declare class TicketSoldEvent implements IEvent {
    readonly ticketId: Uuid;
    readonly eventId: Uuid;
    readonly buyerId: Uuid;
    readonly sellerId: Uuid;
    readonly soldPrice: Price;
    readonly soldAt: Date;
    readonly occurredAt: Date;
    constructor(ticketId: Uuid, eventId: Uuid, buyerId: Uuid, sellerId: Uuid, soldPrice: Price, soldAt?: Date, occurredAt?: Date);
    static readonly eventName = "ticket.sold";
    getEventName(): string;
    toJSON(): Record<string, any>;
    static fromJSON(data: Record<string, any>): TicketSoldEvent;
}
