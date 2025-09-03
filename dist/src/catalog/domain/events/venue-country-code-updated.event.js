"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.VenueCountryCodeUpdatedEvent = void 0;
class VenueCountryCodeUpdatedEvent {
    venueId;
    oldCountryCode;
    newCountryCode;
    constructor(venueId, oldCountryCode, newCountryCode) {
        this.venueId = venueId;
        this.oldCountryCode = oldCountryCode;
        this.newCountryCode = newCountryCode;
    }
}
exports.VenueCountryCodeUpdatedEvent = VenueCountryCodeUpdatedEvent;
//# sourceMappingURL=venue-country-code-updated.event.js.map