import { IEvent } from '@nestjs/cqrs';
import { Uuid } from '@/shared/value-objects/uuid.vo';
import { Price } from '@/shared/value-objects/price.vo';

export class TicketListedEvent implements IEvent {
  constructor(
    public readonly ticketId: Uuid,
    public readonly eventId: Uuid,
    public readonly type: string,
    public readonly faceValue: Price,
    public readonly listingPrice: Price,
    public readonly currency: string,
    public readonly sellerId: Uuid,
    public readonly listedAt: Date = new Date(),
    public readonly occurredAt: Date = new Date(),
  ) {}

  static readonly eventName = 'ticket.listed';

  getEventName(): string {
    return TicketListedEvent.eventName;
  }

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
      listedAt: this.listedAt.toISOString(),
      occurredAt: this.occurredAt.toISOString(),
    };
  }

  static fromJSON(data: Record<string, any>): TicketListedEvent {
    return new TicketListedEvent(
      Uuid.create(data.ticketId),
      Uuid.create(data.eventId),
      data.type,
      Price.fromJSON(data.faceValue),
      Price.fromJSON(data.listingPrice),
      data.currency,
      Uuid.create(data.sellerId),
      new Date(data.listedAt),
      new Date(data.occurredAt),
    );
  }
}
