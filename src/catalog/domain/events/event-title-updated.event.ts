import { IEvent } from '@nestjs/cqrs';
import { Uuid } from '@/shared/value-objects/uuid.vo';

export class EventTitleUpdatedEvent implements IEvent {
  constructor(
    public readonly eventId: Uuid,
    public readonly oldTitle: string,
    public readonly newTitle: string,
  ) {}
}
