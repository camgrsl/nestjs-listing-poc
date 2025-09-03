"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.EventSlugUpdatedEvent = void 0;
class EventSlugUpdatedEvent {
    eventId;
    oldSlug;
    newSlug;
    constructor(eventId, oldSlug, newSlug) {
        this.eventId = eventId;
        this.oldSlug = oldSlug;
        this.newSlug = newSlug;
    }
}
exports.EventSlugUpdatedEvent = EventSlugUpdatedEvent;
//# sourceMappingURL=event-slug-updated.event.js.map