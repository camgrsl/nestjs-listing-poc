"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.VenueAggregate = void 0;
const cqrs_1 = require("@nestjs/cqrs");
const venue_created_event_1 = require("../events/venue-created.event");
const venue_name_updated_event_1 = require("../events/venue-name-updated.event");
const venue_address_updated_event_1 = require("../events/venue-address-updated.event");
const venue_city_updated_event_1 = require("../events/venue-city-updated.event");
const venue_capacity_updated_event_1 = require("../events/venue-capacity-updated.event");
const venue_country_code_updated_event_1 = require("../events/venue-country-code-updated.event");
class VenueAggregate extends cqrs_1.AggregateRoot {
    _id;
    _name;
    _address;
    _city;
    _capacity;
    _countryCode;
    constructor(_id, _name, _address, _city, _capacity, _countryCode) {
        super();
        this._id = _id;
        this._name = _name;
        this._address = _address;
        this._city = _city;
        this._capacity = _capacity;
        this._countryCode = _countryCode;
    }
    static create(id, name, address, city, capacity, countryCode) {
        if (!name?.trim()) {
            throw new Error('Venue name is required');
        }
        if (capacity !== undefined && capacity < 0) {
            throw new Error('Venue capacity cannot be negative');
        }
        if (countryCode !== undefined && (countryCode.length !== 2 || !/^[A-Z]{2}$/.test(countryCode))) {
            throw new Error('Country code must be exactly 2 uppercase letters');
        }
        const venue = new VenueAggregate(id, name.trim(), address?.trim(), city?.trim(), capacity, countryCode);
        venue.apply(new venue_created_event_1.VenueCreatedEvent(id, name.trim(), address?.trim(), city?.trim(), capacity, countryCode));
        return venue;
    }
    static fromPersistence(id, name, address, city, capacity, countryCode) {
        return new VenueAggregate(id, name, address, city, capacity, countryCode);
    }
    get id() {
        return this._id;
    }
    get name() {
        return this._name;
    }
    get address() {
        return this._address;
    }
    get city() {
        return this._city;
    }
    get capacity() {
        return this._capacity;
    }
    get countryCode() {
        return this._countryCode;
    }
    updateName(name) {
        if (!name?.trim()) {
            throw new Error('Venue name is required');
        }
        const oldName = this._name;
        const newName = name.trim();
        if (oldName !== newName) {
            this._name = newName;
            this.apply(new venue_name_updated_event_1.VenueNameUpdatedEvent(this._id, oldName, newName));
        }
    }
    updateAddress(address) {
        const oldAddress = this._address;
        const newAddress = address?.trim();
        if (oldAddress !== newAddress) {
            this._address = newAddress;
            this.apply(new venue_address_updated_event_1.VenueAddressUpdatedEvent(this._id, oldAddress, newAddress));
        }
    }
    updateCity(city) {
        const oldCity = this._city;
        const newCity = city?.trim();
        if (oldCity !== newCity) {
            this._city = newCity;
            this.apply(new venue_city_updated_event_1.VenueCityUpdatedEvent(this._id, oldCity, newCity));
        }
    }
    updateCapacity(capacity) {
        if (capacity < 0) {
            throw new Error('Venue capacity cannot be negative');
        }
        const oldCapacity = this._capacity;
        if (oldCapacity !== capacity) {
            this._capacity = capacity;
            this.apply(new venue_capacity_updated_event_1.VenueCapacityUpdatedEvent(this._id, oldCapacity, capacity));
        }
    }
    updateCountryCode(countryCode) {
        if (countryCode !== undefined && (countryCode.length !== 2 || !/^[A-Z]{2}$/.test(countryCode))) {
            throw new Error('Country code must be exactly 2 uppercase letters');
        }
        const oldCountryCode = this._countryCode;
        if (oldCountryCode !== countryCode) {
            this._countryCode = countryCode;
            this.apply(new venue_country_code_updated_event_1.VenueCountryCodeUpdatedEvent(this._id, oldCountryCode, countryCode));
        }
    }
}
exports.VenueAggregate = VenueAggregate;
//# sourceMappingURL=venue.aggregate.js.map