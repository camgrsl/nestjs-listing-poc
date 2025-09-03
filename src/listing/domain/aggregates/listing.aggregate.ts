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
    private readonly id: Uuid,
    private readonly eventInfo: EventInfo,
    private readonly venueInfo: VenueInfo,
    private readonly ticketInfo: TicketInfo,
    private readonly createdAt: Date = new Date(),
    private updatedAt: Date = new Date(),
  ) {
    super();
  }

  static create(
    ticketId: Uuid,
    eventInfo: EventInfo,
    venueInfo: VenueInfo | undefined,
    ticketInfo: TicketInfo,
  ): ListingAggregate {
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

  getId(): Uuid {
    return this.id;
  }

  getEventInfo(): EventInfo {
    return this.eventInfo;
  }

  getVenueInfo(): VenueInfo {
    return this.venueInfo;
  }

  getTicketInfo(): TicketInfo {
    return this.ticketInfo;
  }

  getCreatedAt(): Date {
    return this.createdAt;
  }

  getUpdatedAt(): Date {
    return this.updatedAt;
  }

  canBeReserved(): boolean {
    return this.ticketInfo.status.isListed();
  }

  reserve(customerId: string, durationMinutes: number = 15): void {
    if (!this.canBeReserved()) {
      throw new Error('Listing cannot be reserved - ticket is not in listed status');
    }

    const reservedUntil = new Date(Date.now() + durationMinutes * 60 * 1000);
    
    this.apply(new ListingReservedEvent(
      this.id,
      customerId,
      reservedUntil
    ));
  }

  toJSON(): Record<string, any> {
    return {
      id: this.id.value,
      eventInfo: this.eventInfo,
      venueInfo: this.venueInfo,
      ticketInfo: {
        ...this.ticketInfo,
        faceValue: this.ticketInfo.faceValue.toJSON(),
        listingPrice: this.ticketInfo.listingPrice.toJSON(),
        status: this.ticketInfo.status.value,
      },
      createdAt: this.createdAt.toISOString(),
      updatedAt: this.updatedAt.toISOString(),
    };
  }
}
