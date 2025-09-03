import { IEvent } from '@nestjs/cqrs';
import { Uuid } from '@/shared/value-objects/uuid.vo';

export class EventCreatedEvent implements IEvent {
  constructor(
    public readonly eventId: Uuid,
    public readonly title: string,
    public readonly startsAt?: Date,
    public readonly venueId?: Uuid,
    public readonly artistIds: Uuid[] = [],
  ) {}
}
