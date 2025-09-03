import { IEvent } from '@nestjs/cqrs';
import { Uuid } from '@/shared/value-objects/uuid.vo';

export class EventSlugUpdatedEvent implements IEvent {
  constructor(
    public readonly eventId: Uuid,
    public readonly oldSlug: string,
    public readonly newSlug: string,
  ) {}
}
