"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.VenueCapacityUpdatedEvent = void 0;
class VenueCapacityUpdatedEvent {
    venueId;
    oldCapacity;
    newCapacity;
    constructor(venueId, oldCapacity, newCapacity) {
        this.venueId = venueId;
        this.oldCapacity = oldCapacity;
        this.newCapacity = newCapacity;
    }
}
exports.VenueCapacityUpdatedEvent = VenueCapacityUpdatedEvent;
//# sourceMappingURL=venue-capacity-updated.event.js.map