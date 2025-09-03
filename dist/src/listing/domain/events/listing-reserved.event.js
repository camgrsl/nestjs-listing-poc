"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ListingReservedEvent = void 0;
const uuid_vo_1 = require("../../../shared/value-objects/uuid.vo");
class ListingReservedEvent {
    listingId;
    customerId;
    reservedUntil;
    occurredAt;
    constructor(listingId, customerId, reservedUntil, occurredAt = new Date()) {
        this.listingId = listingId;
        this.customerId = customerId;
        this.reservedUntil = reservedUntil;
        this.occurredAt = occurredAt;
    }
    static eventName = 'listing.reserved';
    getEventName() {
        return ListingReservedEvent.eventName;
    }
    toJSON() {
        return {
            eventName: this.getEventName(),
            listingId: this.listingId.value,
            customerId: this.customerId,
            reservedUntil: this.reservedUntil.toISOString(),
            occurredAt: this.occurredAt.toISOString(),
        };
    }
    static fromJSON(data) {
        return new ListingReservedEvent(uuid_vo_1.Uuid.create(data.listingId), data.customerId, new Date(data.reservedUntil), new Date(data.occurredAt));
    }
}
exports.ListingReservedEvent = ListingReservedEvent;
//# sourceMappingURL=listing-reserved.event.js.map