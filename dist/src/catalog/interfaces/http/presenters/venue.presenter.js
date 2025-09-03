"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.VenuePresenter = void 0;
class VenuePresenter {
    id;
    name;
    address;
    city;
    capacity;
    countryCode;
    constructor(venue) {
        this.id = venue.id.value;
        this.name = venue.name;
        this.address = venue.address;
        this.city = venue.city;
        this.capacity = venue.capacity;
        this.countryCode = venue.countryCode;
    }
    static fromAggregate(venue) {
        return new VenuePresenter(venue);
    }
    static fromAggregates(venues) {
        return venues.map(venue => new VenuePresenter(venue));
    }
}
exports.VenuePresenter = VenuePresenter;
//# sourceMappingURL=venue.presenter.js.map