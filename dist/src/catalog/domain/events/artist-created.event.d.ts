import { IEvent } from '@nestjs/cqrs';
import { Uuid } from '@/shared/value-objects/uuid.vo';
export declare class ArtistCreatedEvent implements IEvent {
    readonly artistId: Uuid;
    readonly name: string;
    constructor(artistId: Uuid, name: string);
}
