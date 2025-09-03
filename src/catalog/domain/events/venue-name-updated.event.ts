import { IEvent } from '@nestjs/cqrs';
import { Uuid } from '@/shared/value-objects/uuid.vo';

export class VenueNameUpdatedEvent implements IEvent {
  constructor(
    public readonly venueId: Uuid,
    public readonly oldName: string,
    public readonly newName: string,
  ) {}
}
