import { AggregateRoot } from '@nestjs/cqrs';
import { Uuid } from '@/shared/value-objects/uuid.vo';
export declare class VenueAggregate extends AggregateRoot {
    private readonly _id;
    private _name;
    private _address?;
    private _city?;
    private _capacity?;
    private _countryCode?;
    private constructor();
    static create(id: Uuid, name: string, address?: string, city?: string, capacity?: number, countryCode?: string): VenueAggregate;
    static fromPersistence(id: Uuid, name: string, address?: string, city?: string, capacity?: number, countryCode?: string): VenueAggregate;
    get id(): Uuid;
    get name(): string;
    get address(): string | undefined;
    get city(): string | undefined;
    get capacity(): number | undefined;
    get countryCode(): string | undefined;
    updateName(name: string): void;
    updateAddress(address: string): void;
    updateCity(city: string): void;
    updateCapacity(capacity: number): void;
    updateCountryCode(countryCode: string): void;
}
