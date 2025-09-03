import { AggregateRoot } from '@nestjs/cqrs';
import { Uuid } from '@/shared/value-objects/uuid.vo';
export declare class ArtistAggregate extends AggregateRoot {
    private readonly _id;
    private _name;
    private constructor();
    static create(id: Uuid, name: string): ArtistAggregate;
    static fromPersistence(id: Uuid, name: string): ArtistAggregate;
    get id(): Uuid;
    get name(): string;
    updateName(name: string): void;
}
