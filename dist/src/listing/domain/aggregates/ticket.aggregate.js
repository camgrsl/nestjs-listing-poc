"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TicketAggregate = void 0;
const cqrs_1 = require("@nestjs/cqrs");
const ticket_status_vo_1 = require("../value-objects/ticket-status.vo");
const ticket_created_event_1 = require("../events/ticket-created.event");
const ticket_listed_event_1 = require("../events/ticket-listed.event");
const ticket_sold_event_1 = require("../events/ticket-sold.event");
class TicketAggregate extends cqrs_1.AggregateRoot {
    _id;
    _eventId;
    _type;
    _faceValue;
    _listingPrice;
    _currency;
    _status;
    _sellerId;
    _buyerId;
    constructor(_id, _eventId, _type, _faceValue, _listingPrice, _currency, _status = ticket_status_vo_1.TicketStatus.UPLOADED, _sellerId, _buyerId) {
        super();
        this._id = _id;
        this._eventId = _eventId;
        this._type = _type;
        this._faceValue = _faceValue;
        this._listingPrice = _listingPrice;
        this._currency = _currency;
        this._status = _status;
        this._sellerId = _sellerId;
        this._buyerId = _buyerId;
    }
    static create(id, eventId, type, faceValue, listingPrice, currency, sellerId) {
        if (!type?.trim()) {
            throw new Error('Ticket type is required');
        }
        if (!currency?.trim()) {
            throw new Error('Currency is required');
        }
        if (faceValue.currency !== currency) {
            throw new Error('Face value currency must match ticket currency');
        }
        if (listingPrice.currency !== currency) {
            throw new Error('Listing price currency must match ticket currency');
        }
        if (listingPrice.amount > faceValue.amount * 10) {
            throw new Error('Listing price cannot exceed 10x the face value');
        }
        const trimmedType = type.trim();
        const ticket = new TicketAggregate(id, eventId, trimmedType, faceValue, listingPrice, currency.trim().toUpperCase(), ticket_status_vo_1.TicketStatus.UPLOADED, sellerId);
        ticket.apply(new ticket_created_event_1.TicketCreatedEvent(id, eventId, trimmedType, faceValue, listingPrice, currency.trim().toUpperCase(), sellerId));
        return ticket;
    }
    static fromPersistence(id, eventId, type, faceValue, listingPrice, currency, sellerId, status, buyerId) {
        return new TicketAggregate(id, eventId, type, faceValue, listingPrice, currency, status || ticket_status_vo_1.TicketStatus.UPLOADED, sellerId, buyerId);
    }
    get id() {
        return this._id;
    }
    get eventId() {
        return this._eventId;
    }
    get type() {
        return this._type;
    }
    get faceValue() {
        return this._faceValue;
    }
    get listingPrice() {
        return this._listingPrice;
    }
    get currency() {
        return this._currency;
    }
    get status() {
        return this._status;
    }
    get sellerId() {
        return this._sellerId;
    }
    get buyerId() {
        return this._buyerId;
    }
    isReasonablyPriced() {
        return this._listingPrice.amount <= this._faceValue.amount * 2;
    }
    getMarkupPercentage() {
        if (this._faceValue.amount === 0) {
            return 0;
        }
        return ((this._listingPrice.amount - this._faceValue.amount) / this._faceValue.amount) * 100;
    }
    canList() {
        return this._status.canTransitionTo(ticket_status_vo_1.TicketStatus.LISTED);
    }
    canSell() {
        return this._status.canTransitionTo(ticket_status_vo_1.TicketStatus.SOLD);
    }
    list() {
        if (!this.canList()) {
            throw new Error(`Cannot list ticket in ${this._status.value} status`);
        }
        this._status = ticket_status_vo_1.TicketStatus.LISTED;
        this.apply(new ticket_listed_event_1.TicketListedEvent(this._id, this._eventId, this._type, this._faceValue, this._listingPrice, this._currency, this._sellerId));
    }
    sell(buyerId, soldPrice) {
        if (!this.canSell()) {
            throw new Error(`Cannot sell ticket in ${this._status.value} status`);
        }
        const finalPrice = soldPrice || this._listingPrice;
        if (finalPrice.currency !== this._currency) {
            throw new Error('Sold price currency must match ticket currency');
        }
        this._status = ticket_status_vo_1.TicketStatus.SOLD;
        this._buyerId = buyerId;
        this.apply(new ticket_sold_event_1.TicketSoldEvent(this._id, this._eventId, buyerId, this._sellerId, finalPrice));
    }
    getAvailableActions() {
        const actions = [];
        if (this.canList())
            actions.push('list');
        if (this.canSell())
            actions.push('sell');
        return actions;
    }
    hasBuyer() {
        return this._buyerId !== undefined;
    }
    isSellerUser(userId) {
        return this._sellerId.equals(userId);
    }
    isBuyerUser(userId) {
        return this._buyerId?.equals(userId) ?? false;
    }
    isOwnedByUser(userId) {
        return this.isSellerUser(userId) || this.isBuyerUser(userId);
    }
}
exports.TicketAggregate = TicketAggregate;
//# sourceMappingURL=ticket.aggregate.js.map