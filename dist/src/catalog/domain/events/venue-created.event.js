"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.VenueCreatedEvent = void 0;
class VenueCreatedEvent {
    venueId;
    name;
    address;
    city;
    capacity;
    countryCode;
    constructor(venueId, name, address, city, capacity, countryCode) {
        this.venueId = venueId;
        this.name = name;
        this.address = address;
        this.city = city;
        this.capacity = capacity;
        this.countryCode = countryCode;
    }
}
exports.VenueCreatedEvent = VenueCreatedEvent;
//# sourceMappingURL=venue-created.event.js.map