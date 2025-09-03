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
    private readonly id: Uuid,
    private name: string,
    private address?: string,
    private city?: string,
    private capacity?: number,
    private countryCode?: string,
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

  getId(): Uuid {
    return this.id;
  }

  getName(): string {
    return this.name;
  }

  getAddress(): string | undefined {
    return this.address;
  }

  getCity(): string | undefined {
    return this.city;
  }

  getCapacity(): number | undefined {
    return this.capacity;
  }

  getCountryCode(): string | undefined {
    return this.countryCode;
  }

  updateName(name: string): void {
    if (!name?.trim()) {
      throw new Error('Venue name is required');
    }
    
    const oldName = this.name;
    const newName = name.trim();
    
    if (oldName !== newName) {
      this.name = newName;
      this.apply(new VenueNameUpdatedEvent(this.id, oldName, newName));
    }
  }

  updateAddress(address: string): void {
    const oldAddress = this.address;
    const newAddress = address?.trim();
    
    if (oldAddress !== newAddress) {
      this.address = newAddress;
      this.apply(new VenueAddressUpdatedEvent(this.id, oldAddress, newAddress));
    }
  }

  updateCity(city: string): void {
    const oldCity = this.city;
    const newCity = city?.trim();
    
    if (oldCity !== newCity) {
      this.city = newCity;
      this.apply(new VenueCityUpdatedEvent(this.id, oldCity, newCity));
    }
  }

  updateCapacity(capacity: number): void {
    if (capacity < 0) {
      throw new Error('Venue capacity cannot be negative');
    }
    
    const oldCapacity = this.capacity;
    
    if (oldCapacity !== capacity) {
      this.capacity = capacity;
      this.apply(new VenueCapacityUpdatedEvent(this.id, oldCapacity, capacity));
    }
  }

  updateCountryCode(countryCode: string): void {
    if (countryCode !== undefined && (countryCode.length !== 2 || !/^[A-Z]{2}$/.test(countryCode))) {
      throw new Error('Country code must be exactly 2 uppercase letters');
    }
    
    const oldCountryCode = this.countryCode;
    
    if (oldCountryCode !== countryCode) {
      this.countryCode = countryCode;
      this.apply(new VenueCountryCodeUpdatedEvent(this.id, oldCountryCode, countryCode));
    }
  }
}
