"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ListingAggregate = void 0;
const cqrs_1 = require("@nestjs/cqrs");
const uuid_vo_1 = require("../../../shared/value-objects/uuid.vo");
const price_vo_1 = require("../../../shared/value-objects/price.vo");
const ticket_status_vo_1 = require("../value-objects/ticket-status.vo");
const listing_reserved_event_1 = require("../events/listing-reserved.event");
class ListingAggregate extends cqrs_1.AggregateRoot {
    _id;
    _eventInfo;
    _venueInfo;
    _ticketInfo;
    _createdAt;
    _updatedAt;
    constructor(_id, _eventInfo, _venueInfo, _ticketInfo, _createdAt = new Date(), _updatedAt = new Date()) {
        super();
        this._id = _id;
        this._eventInfo = _eventInfo;
        this._venueInfo = _venueInfo;
        this._ticketInfo = _ticketInfo;
        this._createdAt = _createdAt;
        this._updatedAt = _updatedAt;
    }
    static create(ticketId, eventInfo, venueInfo, ticketInfo) {
        const defaultVenueInfo = venueInfo || {
            id: 'unknown',
            name: 'Unknown Venue',
            address: '',
            city: '',
            capacity: 0,
            countryCode: 'XX',
        };
        return new ListingAggregate(ticketId, eventInfo, defaultVenueInfo, ticketInfo);
    }
    static fromJSON(data) {
        return new ListingAggregate(uuid_vo_1.Uuid.create(data.id), data.eventInfo, data.venueInfo, {
            ...data.ticketInfo,
            faceValue: price_vo_1.Price.fromJSON(data.ticketInfo.faceValue),
            listingPrice: price_vo_1.Price.fromJSON(data.ticketInfo.listingPrice),
            status: ticket_status_vo_1.TicketStatus.create(data.ticketInfo.status),
        }, new Date(data.createdAt), new Date(data.updatedAt));
    }
    get id() {
        return this._id;
    }
    get eventInfo() {
        return this._eventInfo;
    }
    get venueInfo() {
        return this._venueInfo;
    }
    get ticketInfo() {
        return this._ticketInfo;
    }
    get createdAt() {
        return this._createdAt;
    }
    get updatedAt() {
        return this._updatedAt;
    }
    canBeReserved() {
        return this._ticketInfo.status.isListed();
    }
    reserve(customerId, durationMinutes = 15) {
        if (!this.canBeReserved()) {
            throw new Error('Listing cannot be reserved - ticket is not in listed status');
        }
        const reservedUntil = new Date(Date.now() + durationMinutes * 60 * 1000);
        this.apply(new listing_reserved_event_1.ListingReservedEvent(this._id, customerId, reservedUntil));
    }
    toJSON() {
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
exports.ListingAggregate = ListingAggregate;
//# sourceMappingURL=listing.aggregate.js.map