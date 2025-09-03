"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.EventPresenter = void 0;
class EventPresenter {
    id;
    title;
    slug;
    startsAt;
    venueId;
    artistIds;
    constructor(event) {
        this.id = event.id.value;
        this.title = event.title;
        this.slug = event.slug;
        this.startsAt = event.startsAt?.toISOString();
        this.venueId = event.venueId?.value;
        this.artistIds = event.artistIds.map(id => id.value);
    }
    static fromAggregate(event) {
        return new EventPresenter(event);
    }
    static fromAggregates(events) {
        return events.map(event => new EventPresenter(event));
    }
}
exports.EventPresenter = EventPresenter;
//# sourceMappingURL=event.presenter.js.map