import { IEvent } from '@nestjs/cqrs';
import { Uuid } from '@/shared/value-objects/uuid.vo';

export class VenueCreatedEvent implements IEvent {
  constructor(
    public readonly venueId: Uuid,
    public readonly name: string,
    public readonly address?: string,
    public readonly city?: string,
    public readonly capacity?: number,
    public readonly countryCode?: string,
  ) {}
}
