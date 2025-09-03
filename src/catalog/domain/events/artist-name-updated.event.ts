import { IEvent } from '@nestjs/cqrs';
import { Uuid } from '@/shared/value-objects/uuid.vo';

export class ArtistNameUpdatedEvent implements IEvent {
  constructor(
    public readonly artistId: Uuid,
    public readonly oldName: string,
    public readonly newName: string,
  ) {}
}
