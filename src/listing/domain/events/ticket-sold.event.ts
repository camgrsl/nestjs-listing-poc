import { IEvent } from '@nestjs/cqrs';
import { Uuid } from '@/shared/value-objects/uuid.vo';
import { Price } from '@/shared/value-objects/price.vo';

/**
 * TicketSoldEvent
 * 
 * Domain event fired when a ticket transitions from 'reserved' to 'sold' state.
 * This represents the final sale of the ticket to a customer.
 */
export class TicketSoldEvent implements IEvent {
  constructor(
    public readonly ticketId: Uuid,
    public readonly eventId: Uuid,
    public readonly buyerId: Uuid,
    public readonly sellerId: Uuid,
    public readonly soldPrice: Price,
    public readonly soldAt: Date = new Date(),
    public readonly occurredAt: Date = new Date(),
  ) {}

  /**
   * Event name for identification
   */
  static readonly eventName = 'ticket.sold';

  /**
   * Get event name
   */
  getEventName(): string {
    return TicketSoldEvent.eventName;
  }

  /**
   * Convert to plain object for serialization
   */
  toJSON(): Record<string, any> {
    return {
      eventName: this.getEventName(),
      ticketId: this.ticketId.value,
      eventId: this.eventId.value,
      buyerId: this.buyerId.value,
      sellerId: this.sellerId.value,
      soldPrice: this.soldPrice.toJSON(),
      soldAt: this.soldAt.toISOString(),
      occurredAt: this.occurredAt.toISOString(),
    };
  }

  /**
   * Create event from plain object
   */
  static fromJSON(data: Record<string, any>): TicketSoldEvent {
    return new TicketSoldEvent(
      Uuid.create(data.ticketId),
      Uuid.create(data.eventId),
      Uuid.create(data.buyerId),
      Uuid.create(data.sellerId),
      Price.fromJSON(data.soldPrice),
      new Date(data.soldAt),
      new Date(data.occurredAt),
    );
  }
}
