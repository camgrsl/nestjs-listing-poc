"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ListingPresenter = void 0;
class ListingPresenter {
    id;
    event;
    venue;
    ticket;
    status;
    createdAt;
    updatedAt;
    static fromAggregate(aggregate, status = 'free') {
        const p = new ListingPresenter();
        p.id = aggregate.id.value;
        p.event = aggregate.eventInfo;
        p.venue = aggregate.venueInfo;
        p.ticket = {
            ...aggregate.ticketInfo,
            faceValue: aggregate.ticketInfo.faceValue.toJSON(),
            listingPrice: aggregate.ticketInfo.listingPrice.toJSON(),
            status: aggregate.ticketInfo.status.value,
        };
        p.status = status;
        p.createdAt = aggregate.createdAt.toISOString();
        p.updatedAt = aggregate.updatedAt.toISOString();
        return p;
    }
    static fromAggregates(aggregates, statuses) {
        if (statuses && statuses.length === aggregates.length) {
            return aggregates.map((agg, i) => ListingPresenter.fromAggregate(agg, statuses[i]));
        }
        return aggregates.map(agg => ListingPresenter.fromAggregate(agg));
    }
}
exports.ListingPresenter = ListingPresenter;
//# sourceMappingURL=listing.presenter.js.map