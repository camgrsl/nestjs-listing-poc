"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.EventCreatedEvent = void 0;
class EventCreatedEvent {
    eventId;
    title;
    startsAt;
    venueId;
    artistIds;
    constructor(eventId, title, startsAt, venueId, artistIds = []) {
        this.eventId = eventId;
        this.title = title;
        this.startsAt = startsAt;
        this.venueId = venueId;
        this.artistIds = artistIds;
    }
}
exports.EventCreatedEvent = EventCreatedEvent;
//# sourceMappingURL=event-created.event.js.map