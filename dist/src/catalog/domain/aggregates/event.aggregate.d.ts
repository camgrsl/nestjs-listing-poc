import { AggregateRoot } from '@nestjs/cqrs';
import { Uuid } from '@/shared/value-objects/uuid.vo';
export declare class EventAggregate extends AggregateRoot {
    private readonly _id;
    private _title;
    private _slug;
    private _startsAt?;
    private _venueId?;
    private _artistIds;
    private constructor();
    static create(id: Uuid, title: string, startsAt?: Date, venueId?: Uuid, artistIds?: Uuid[]): EventAggregate;
    static fromPersistence(id: Uuid, title: string, slug: string, startsAt?: Date, venueId?: Uuid, artistIds?: Uuid[]): EventAggregate;
    get id(): Uuid;
    get title(): string;
    get slug(): string;
    get startsAt(): Date | undefined;
    get venueId(): Uuid | undefined;
    get artistIds(): Uuid[];
    updateTitle(title: string): void;
    updateStartTime(startsAt: Date): void;
    assignVenue(venueId: Uuid): void;
    addArtist(artistId: Uuid): void;
    removeArtist(artistId: Uuid): void;
}
