"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.VenueNameUpdatedEvent = void 0;
class VenueNameUpdatedEvent {
    venueId;
    oldName;
    newName;
    constructor(venueId, oldName, newName) {
        this.venueId = venueId;
        this.oldName = oldName;
        this.newName = newName;
    }
}
exports.VenueNameUpdatedEvent = VenueNameUpdatedEvent;
//# sourceMappingURL=venue-name-updated.event.js.map