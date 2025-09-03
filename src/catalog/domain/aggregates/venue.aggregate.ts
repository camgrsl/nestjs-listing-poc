import { AggregateRoot } from '@nestjs/cqrs';
import { Uuid } from '@/shared/value-objects/uuid.vo';
import { VenueCreatedEvent } from '@/catalog/domain/events/venue-created.event';
import { VenueNameUpdatedEvent } from '@/catalog/domain/events/venue-name-updated.event';
import { VenueAddressUpdatedEvent } from '@/catalog/domain/events/venue-address-updated.event';
import { VenueCityUpdatedEvent } from '@/catalog/domain/events/venue-city-updated.event';
import { VenueCapacityUpdatedEvent } from '@/catalog/domain/events/venue-capacity-updated.event';
import { VenueCountryCodeUpdatedEvent } from '@/catalog/domain/events/venue-country-code-updated.event';

export class VenueAggregate extends AggregateRoot {
  private constructor(
    private readonly _id: Uuid,
    private _name: string,
    private _address?: string,
    private _city?: string,
    private _capacity?: number,
    private _countryCode?: string,
  ) {
    super();
  }

  static create(
    id: Uuid,
    name: string,
    address?: string,
    city?: string,
    capacity?: number,
    countryCode?: string,
  ): VenueAggregate {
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
    venue.apply(new VenueCreatedEvent(id, name.trim(), address?.trim(), city?.trim(), capacity, countryCode));
    return venue;
  }

  static fromPersistence(
    id: Uuid,
    name: string,
    address?: string,
    city?: string,
    capacity?: number,
    countryCode?: string,
  ): VenueAggregate {
    return new VenueAggregate(id, name, address, city, capacity, countryCode);
  }

  get id(): Uuid {
    return this._id;
  }

  get name(): string {
    return this._name;
  }

  get address(): string | undefined {
    return this._address;
  }

  get city(): string | undefined {
    return this._city;
  }

  get capacity(): number | undefined {
    return this._capacity;
  }

  get countryCode(): string | undefined {
    return this._countryCode;
  }

  updateName(name: string): void {
    if (!name?.trim()) {
      throw new Error('Venue name is required');
    }
    
    const oldName = this._name;
    const newName = name.trim();
    
    if (oldName !== newName) {
      this._name = newName;
      this.apply(new VenueNameUpdatedEvent(this._id, oldName, newName));
    }
  }

  updateAddress(address: string): void {
    const oldAddress = this._address;
    const newAddress = address?.trim();
    
    if (oldAddress !== newAddress) {
      this._address = newAddress;
      this.apply(new VenueAddressUpdatedEvent(this._id, oldAddress, newAddress));
    }
  }

  updateCity(city: string): void {
    const oldCity = this._city;
    const newCity = city?.trim();
    
    if (oldCity !== newCity) {
      this._city = newCity;
      this.apply(new VenueCityUpdatedEvent(this._id, oldCity, newCity));
    }
  }

  updateCapacity(capacity: number): void {
    if (capacity < 0) {
      throw new Error('Venue capacity cannot be negative');
    }
    
    const oldCapacity = this._capacity;
    
    if (oldCapacity !== capacity) {
      this._capacity = capacity;
      this.apply(new VenueCapacityUpdatedEvent(this._id, oldCapacity, capacity));
    }
  }

  updateCountryCode(countryCode: string): void {
    if (countryCode !== undefined && (countryCode.length !== 2 || !/^[A-Z]{2}$/.test(countryCode))) {
      throw new Error('Country code must be exactly 2 uppercase letters');
    }
    
    const oldCountryCode = this._countryCode;
    
    if (oldCountryCode !== countryCode) {
      this._countryCode = countryCode;
      this.apply(new VenueCountryCodeUpdatedEvent(this._id, oldCountryCode, countryCode));
    }
  }
}
