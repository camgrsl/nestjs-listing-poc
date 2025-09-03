import { IEvent } from '@nestjs/cqrs';
import { Uuid } from '@/shared/value-objects/uuid.vo';
export declare class ArtistNameUpdatedEvent implements IEvent {
    readonly artistId: Uuid;
    readonly oldName: string;
    readonly newName: string;
    constructor(artistId: Uuid, oldName: string, newName: string);
}
