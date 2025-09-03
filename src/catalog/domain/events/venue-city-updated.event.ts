import { IEvent } from '@nestjs/cqrs';
import { Uuid } from '@/shared/value-objects/uuid.vo';

export class VenueCityUpdatedEvent implements IEvent {
  constructor(
    public readonly venueId: Uuid,
    public readonly oldCity: string | undefined,
    public readonly newCity: string,
  ) {}
}
