import { IEvent } from '@nestjs/cqrs';
import { Uuid } from '@/shared/value-objects/uuid.vo';

export class VenueCapacityUpdatedEvent implements IEvent {
  constructor(
    public readonly venueId: Uuid,
    public readonly oldCapacity: number | undefined,
    public readonly newCapacity: number,
  ) {}
}
