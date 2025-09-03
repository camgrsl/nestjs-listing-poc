import { AggregateRoot } from '@nestjs/cqrs';
import { Uuid } from '@/shared/value-objects/uuid.vo';
import { Price } from '@/shared/value-objects/price.vo';
import { TicketStatus } from '@/listing/domain/value-objects/ticket-status.vo';
import { ListingReservedEvent } from '@/listing/domain/events/listing-reserved.event';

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

export class ListingAggregate extends AggregateRoot {
  private constructor(
    private readonly _id: Uuid,
    private readonly _eventInfo: EventInfo,
    private readonly _venueInfo: VenueInfo,
    private readonly _ticketInfo: TicketInfo,
    private readonly _createdAt: Date = new Date(),
    private _updatedAt: Date = new Date(),
  ) {
    super();
  }

  static create(
    ticketId: Uuid,
    eventInfo: EventInfo,
    venueInfo: VenueInfo | undefined,
    ticketInfo: TicketInfo,
  ): ListingAggregate {
    // Provide default venue info if not available
    const defaultVenueInfo: VenueInfo = venueInfo || {
      id: 'unknown',
      name: 'Unknown Venue',
      address: '',
      city: '',
      capacity: 0,
      countryCode: 'XX',
    };

    return new ListingAggregate(
      ticketId, // Use ticket ID as listing ID
      eventInfo,
      defaultVenueInfo,
      ticketInfo,
    );
  }

  /**
   * Reconstruct from Redis JSON data
   */
  static fromJSON(data: any): ListingAggregate {
    return new ListingAggregate(
      Uuid.create(data.id),
      data.eventInfo,
      data.venueInfo,
      {
        ...data.ticketInfo,
        faceValue: Price.fromJSON(data.ticketInfo.faceValue),
        listingPrice: Price.fromJSON(data.ticketInfo.listingPrice),
        status: TicketStatus.create(data.ticketInfo.status),
      },
      new Date(data.createdAt),
      new Date(data.updatedAt),
    );
  }

  get id(): Uuid {
    return this._id;
  }

  get eventInfo(): EventInfo {
    return this._eventInfo;
  }

  get venueInfo(): VenueInfo {
    return this._venueInfo;
  }

  get ticketInfo(): TicketInfo {
    return this._ticketInfo;
  }

  get createdAt(): Date {
    return this._createdAt;
  }

  get updatedAt(): Date {
    return this._updatedAt;
  }

  // Business Logic

  /**
   * Check if listing can be reserved (based on ticket status only)
   */
  canBeReserved(): boolean {
    return this._ticketInfo.status.isListed();
  }

  /**
   * Reserve the listing for a customer
   * Records a ListingReservedEvent domain event
   */
  reserve(customerId: string, durationMinutes: number = 15): void {
    if (!this.canBeReserved()) {
      throw new Error('Listing cannot be reserved - ticket is not in listed status');
    }

    const reservedUntil = new Date(Date.now() + durationMinutes * 60 * 1000);
    
    // Record the domain event
    this.apply(new ListingReservedEvent(
      this._id,
      customerId,
      reservedUntil
    ));
  }

  /**
   * Convert to JSON for Redis storage
   */
  toJSON(): Record<string, any> {
    return {
      id: this._id.value,
      eventInfo: this._eventInfo,
      venueInfo: this._venueInfo,
      ticketInfo: {
        ...this._ticketInfo,
        faceValue: this._ticketInfo.faceValue.toJSON(),
        listingPrice: this._ticketInfo.listingPrice.toJSON(),
        status: this._ticketInfo.status.value,
      },
      createdAt: this._createdAt.toISOString(),
      updatedAt: this._updatedAt.toISOString(),
    };
  }
}
