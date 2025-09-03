import { IEvent } from '@nestjs/cqrs';
import { Uuid } from '@/shared/value-objects/uuid.vo';

export class VenueAddressUpdatedEvent implements IEvent {
  constructor(
    public readonly venueId: Uuid,
    public readonly oldAddress: string | undefined,
    public readonly newAddress: string,
  ) {}
}
