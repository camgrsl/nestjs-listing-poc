"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.VenueAddressUpdatedEvent = void 0;
class VenueAddressUpdatedEvent {
    venueId;
    oldAddress;
    newAddress;
    constructor(venueId, oldAddress, newAddress) {
        this.venueId = venueId;
        this.oldAddress = oldAddress;
        this.newAddress = newAddress;
    }
}
exports.VenueAddressUpdatedEvent = VenueAddressUpdatedEvent;
//# sourceMappingURL=venue-address-updated.event.js.map