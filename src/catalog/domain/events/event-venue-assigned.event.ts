import { IEvent } from '@nestjs/cqrs';
import { Uuid } from '@/shared/value-objects/uuid.vo';

export class EventVenueAssignedEvent implements IEvent {
  constructor(
    public readonly eventId: Uuid,
    public readonly venueId: Uuid,
  ) {}
}
