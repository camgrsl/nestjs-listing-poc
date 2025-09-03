"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.VenueCityUpdatedEvent = void 0;
class VenueCityUpdatedEvent {
    venueId;
    oldCity;
    newCity;
    constructor(venueId, oldCity, newCity) {
        this.venueId = venueId;
        this.oldCity = oldCity;
        this.newCity = newCity;
    }
}
exports.VenueCityUpdatedEvent = VenueCityUpdatedEvent;
//# sourceMappingURL=venue-city-updated.event.js.map