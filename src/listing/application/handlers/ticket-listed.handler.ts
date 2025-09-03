import { EventsHandler, IEventHandler } from '@nestjs/cqrs';
import { Inject, Injectable } from '@nestjs/common';
import { TicketListedEvent } from '@/listing/domain/events/ticket-listed.event';
import { ListingAggregate, EventInfo, VenueInfo, TicketInfo } from '@/listing/domain/aggregates/listing.aggregate';
import type { ListingRepository } from '@/listing/domain/repositories/listing.repo';
import { LISTING_REPOSITORY } from '@/listing/domain/repositories/listing.repo';
import { CatalogClient } from '@/catalog/interfaces/client/catalog.client';
import { TicketStatus } from '@/listing/domain/value-objects/ticket-status.vo';

/**
 * TicketListedHandler
 * 
 * Handles TicketListedEvent by creating a complete listing with event, venue, and ticket info.
 * Fetches additional data from catalog service and persists to Redis.
 */
@EventsHandler(TicketListedEvent)
@Injectable()
export class TicketListedHandler implements IEventHandler<TicketListedEvent> {
  constructor(
    @Inject(LISTING_REPOSITORY)
    private readonly listingRepository: ListingRepository,
    private readonly catalogClient: CatalogClient,
  ) {}

  async handle(event: TicketListedEvent): Promise<void> {
    try {
      console.log(`Processing TicketListedEvent for ticket ${event.ticketId.value}`);

      const eventData = await this.catalogClient.getEventById(event.eventId.value);
      if (!eventData) {
        console.error(`Event ${event.eventId.value} not found in catalog`);
        return;
      }

      let venueData: any = null;
      if (eventData.venueId) {
        venueData = await this.catalogClient.getVenueById(eventData.venueId);
      }

      if (!venueData) {
        console.warn(`Venue ${eventData.venueId} not found in catalog - proceeding without venue info`);
      }

      // 4. Build the listing aggregate
      const eventInfo: EventInfo = {
        id: eventData.id,
        title: eventData.title,
        slug: eventData.slug,
        startsAt: eventData.startsAt || new Date(),
      };

      const venueInfo: VenueInfo | undefined = venueData ? {
        id: venueData.id,
        name: venueData.name,
        address: venueData.address,
        city: venueData.city,
        capacity: venueData.capacity,
        countryCode: venueData.countryCode,
      } : undefined;

      const ticketInfo: TicketInfo = {
        id: event.ticketId.value,
        type: event.type,
        faceValue: event.faceValue,
        listingPrice: event.listingPrice,
        currency: event.currency,
        sellerId: event.sellerId.value,
        status: TicketStatus.create('listed'), // Since this is a TicketListedEvent, status is 'listed'
      };

      const listing = ListingAggregate.create(
        event.ticketId,
        eventInfo,
        venueInfo,
        ticketInfo,
      );

      await this.listingRepository.save(listing);

      console.log(`Created listing ${listing.getId().value} for ticket ${event.ticketId.value}`);

    } catch (error) {
      console.error(`Failed to process TicketListedEvent for ticket ${event.ticketId.value}:`, error);
      throw error;
    }
  }
}
