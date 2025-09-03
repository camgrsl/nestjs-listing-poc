"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TicketSoldEvent = void 0;
const uuid_vo_1 = require("../../../shared/value-objects/uuid.vo");
const price_vo_1 = require("../../../shared/value-objects/price.vo");
class TicketSoldEvent {
    ticketId;
    eventId;
    buyerId;
    sellerId;
    soldPrice;
    soldAt;
    occurredAt;
    constructor(ticketId, eventId, buyerId, sellerId, soldPrice, soldAt = new Date(), occurredAt = new Date()) {
        this.ticketId = ticketId;
        this.eventId = eventId;
        this.buyerId = buyerId;
        this.sellerId = sellerId;
        this.soldPrice = soldPrice;
        this.soldAt = soldAt;
        this.occurredAt = occurredAt;
    }
    static eventName = 'ticket.sold';
    getEventName() {
        return TicketSoldEvent.eventName;
    }
    toJSON() {
        return {
            eventName: this.getEventName(),
            ticketId: this.ticketId.value,
            eventId: this.eventId.value,
            buyerId: this.buyerId.value,
            sellerId: this.sellerId.value,
            soldPrice: this.soldPrice.toJSON(),
            soldAt: this.soldAt.toISOString(),
            occurredAt: this.occurredAt.toISOString(),
        };
    }
    static fromJSON(data) {
        return new TicketSoldEvent(uuid_vo_1.Uuid.create(data.ticketId), uuid_vo_1.Uuid.create(data.eventId), uuid_vo_1.Uuid.create(data.buyerId), uuid_vo_1.Uuid.create(data.sellerId), price_vo_1.Price.fromJSON(data.soldPrice), new Date(data.soldAt), new Date(data.occurredAt));
    }
}
exports.TicketSoldEvent = TicketSoldEvent;
//# sourceMappingURL=ticket-sold.event.js.map