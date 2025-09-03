"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.EventStartTimeUpdatedEvent = void 0;
class EventStartTimeUpdatedEvent {
    eventId;
    oldStartsAt;
    newStartsAt;
    constructor(eventId, oldStartsAt, newStartsAt) {
        this.eventId = eventId;
        this.oldStartsAt = oldStartsAt;
        this.newStartsAt = newStartsAt;
    }
}
exports.EventStartTimeUpdatedEvent = EventStartTimeUpdatedEvent;
//# sourceMappingURL=event-start-time-updated.event.js.map