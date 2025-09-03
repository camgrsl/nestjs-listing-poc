import { IEvent } from '@nestjs/cqrs';
import { Uuid } from '@/shared/value-objects/uuid.vo';

export class ListingReservedEvent implements IEvent {
  constructor(
    public readonly listingId: Uuid,
    public readonly customerId: string,
    public readonly reservedUntil: Date,
    public readonly occurredAt: Date = new Date(),
  ) {}

  static readonly eventName = 'listing.reserved';

  getEventName(): string {
    return ListingReservedEvent.eventName;
  }

  toJSON(): Record<string, any> {
    return {
      eventName: this.getEventName(),
      listingId: this.listingId.value,
      customerId: this.customerId,
      reservedUntil: this.reservedUntil.toISOString(),
      occurredAt: this.occurredAt.toISOString(),
    };
  }

  static fromJSON(data: Record<string, any>): ListingReservedEvent {
    return new ListingReservedEvent(
      Uuid.create(data.listingId),
      data.customerId,
      new Date(data.reservedUntil),
      new Date(data.occurredAt),
    );
  }
}
