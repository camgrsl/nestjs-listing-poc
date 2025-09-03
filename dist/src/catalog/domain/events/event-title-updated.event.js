"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.EventTitleUpdatedEvent = void 0;
class EventTitleUpdatedEvent {
    eventId;
    oldTitle;
    newTitle;
    constructor(eventId, oldTitle, newTitle) {
        this.eventId = eventId;
        this.oldTitle = oldTitle;
        this.newTitle = newTitle;
    }
}
exports.EventTitleUpdatedEvent = EventTitleUpdatedEvent;
//# sourceMappingURL=event-title-updated.event.js.map