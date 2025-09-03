import { IEvent } from '@nestjs/cqrs';
import { Uuid } from '@/shared/value-objects/uuid.vo';

export class ArtistCreatedEvent implements IEvent {
  constructor(
    public readonly artistId: Uuid,
    public readonly name: string,
  ) {}
}
