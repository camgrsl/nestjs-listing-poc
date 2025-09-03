import { IEvent } from '@nestjs/cqrs';
import { Uuid } from '@/shared/value-objects/uuid.vo';
export declare class EventArtistAddedEvent implements IEvent {
    readonly eventId: Uuid;
    readonly artistId: Uuid;
    constructor(eventId: Uuid, artistId: Uuid);
}
