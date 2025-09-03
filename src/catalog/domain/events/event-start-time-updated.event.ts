import { IEvent } from '@nestjs/cqrs';
import { Uuid } from '@/shared/value-objects/uuid.vo';

export class EventStartTimeUpdatedEvent implements IEvent {
  constructor(
    public readonly eventId: Uuid,
    public readonly oldStartsAt: Date | undefined,
    public readonly newStartsAt: Date,
  ) {}
}
