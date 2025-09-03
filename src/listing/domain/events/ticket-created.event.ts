import { IEvent } from '@nestjs/cqrs';
import { Uuid } from '@/shared/value-objects/uuid.vo';
import { Price } from '@/shared/value-objects/price.vo';

/**
 * TicketCreatedEvent
 * 
 * Domain event fired when a new ticket is created in the listing.
 * Contains all the essential information about the newly created ticket.
 */
export class TicketCreatedEvent implements IEvent {
  constructor(
    public readonly ticketId: Uuid,
    public readonly eventId: Uuid,
    public readonly type: string,
    public readonly faceValue: Price,
    public readonly listingPrice: Price,
    public readonly currency: string,
    public readonly sellerId: Uuid,
    public readonly occurredAt: Date = new Date(),
  ) {}

  /**
   * Event name for identification
   */
  static readonly eventName = 'ticket.created';

  /**
   * Get event name
   */
  getEventName(): string {
    return TicketCreatedEvent.eventName;
  }

  /**
   * Convert to plain object for serialization
   */
  toJSON(): Record<string, any> {
    return {
      eventName: this.getEventName(),
      ticketId: this.ticketId.value,
      eventId: this.eventId.value,
      type: this.type,
      faceValue: this.faceValue.toJSON(),
      listingPrice: this.listingPrice.toJSON(),
      currency: this.currency,
      sellerId: this.sellerId.value,
      occurredAt: this.occurredAt.toISOString(),
    };
  }

  /**
   * Create event from plain object
   */
  static fromJSON(data: Record<string, any>): TicketCreatedEvent {
    return new TicketCreatedEvent(
      Uuid.create(data.ticketId),
      Uuid.create(data.eventId),
      data.type,
      Price.fromJSON(data.faceValue),
      Price.fromJSON(data.listingPrice),
      data.currency,
      Uuid.create(data.sellerId),
      new Date(data.occurredAt),
    );
  }
}
