"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.TicketListedHandler = void 0;
const cqrs_1 = require("@nestjs/cqrs");
const common_1 = require("@nestjs/common");
const ticket_listed_event_1 = require("../../domain/events/ticket-listed.event");
const listing_aggregate_1 = require("../../domain/aggregates/listing.aggregate");
const listing_repo_1 = require("../../domain/repositories/listing.repo");
const catalog_client_1 = require("../../../catalog/interfaces/client/catalog.client");
const ticket_status_vo_1 = require("../../domain/value-objects/ticket-status.vo");
let TicketListedHandler = class TicketListedHandler {
    listingRepository;
    catalogClient;
    constructor(listingRepository, catalogClient) {
        this.listingRepository = listingRepository;
        this.catalogClient = catalogClient;
    }
    async handle(event) {
        try {
            console.log(`Processing TicketListedEvent for ticket ${event.ticketId.value}`);
            const eventData = await this.catalogClient.getEventById(event.eventId.value);
            if (!eventData) {
                console.error(`Event ${event.eventId.value} not found in catalog`);
                return;
            }
            let venueData = null;
            if (eventData.venueId) {
                venueData = await this.catalogClient.getVenueById(eventData.venueId);
            }
            if (!venueData) {
                console.warn(`Venue ${eventData.venueId} not found in catalog - proceeding without venue info`);
            }
            const eventInfo = {
                id: eventData.id,
                title: eventData.title,
                slug: eventData.slug,
                startsAt: eventData.startsAt || new Date(),
            };
            const venueInfo = venueData ? {
                id: venueData.id,
                name: venueData.name,
                address: venueData.address,
                city: venueData.city,
                capacity: venueData.capacity,
                countryCode: venueData.countryCode,
            } : undefined;
            const ticketInfo = {
                id: event.ticketId.value,
                type: event.type,
                faceValue: event.faceValue,
                listingPrice: event.listingPrice,
                currency: event.currency,
                sellerId: event.sellerId.value,
                status: ticket_status_vo_1.TicketStatus.create('listed'),
            };
            const listing = listing_aggregate_1.ListingAggregate.create(event.ticketId, eventInfo, venueInfo, ticketInfo);
            await this.listingRepository.save(listing);
            console.log(`Created listing ${listing.id.value} for ticket ${event.ticketId.value}`);
        }
        catch (error) {
            console.error(`Failed to process TicketListedEvent for ticket ${event.ticketId.value}:`, error);
            throw error;
        }
    }
};
exports.TicketListedHandler = TicketListedHandler;
exports.TicketListedHandler = TicketListedHandler = __decorate([
    (0, cqrs_1.EventsHandler)(ticket_listed_event_1.TicketListedEvent),
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(listing_repo_1.LISTING_REPOSITORY)),
    __metadata("design:paramtypes", [Object, catalog_client_1.CatalogClient])
], TicketListedHandler);
//# sourceMappingURL=ticket-listed.handler.js.map