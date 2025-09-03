"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TicketListedEvent = void 0;
const uuid_vo_1 = require("../../../shared/value-objects/uuid.vo");
const price_vo_1 = require("../../../shared/value-objects/price.vo");
class TicketListedEvent {
    ticketId;
    eventId;
    type;
    faceValue;
    listingPrice;
    currency;
    sellerId;
    listedAt;
    occurredAt;
    constructor(ticketId, eventId, type, faceValue, listingPrice, currency, sellerId, listedAt = new Date(), occurredAt = new Date()) {
        this.ticketId = ticketId;
        this.eventId = eventId;
        this.type = type;
        this.faceValue = faceValue;
        this.listingPrice = listingPrice;
        this.currency = currency;
        this.sellerId = sellerId;
        this.listedAt = listedAt;
        this.occurredAt = occurredAt;
    }
    static eventName = 'ticket.listed';
    getEventName() {
        return TicketListedEvent.eventName;
    }
    toJSON() {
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
    static fromJSON(data) {
        return new TicketListedEvent(uuid_vo_1.Uuid.create(data.ticketId), uuid_vo_1.Uuid.create(data.eventId), data.type, price_vo_1.Price.fromJSON(data.faceValue), price_vo_1.Price.fromJSON(data.listingPrice), data.currency, uuid_vo_1.Uuid.create(data.sellerId), new Date(data.listedAt), new Date(data.occurredAt));
    }
}
exports.TicketListedEvent = TicketListedEvent;
//# sourceMappingURL=ticket-listed.event.js.map