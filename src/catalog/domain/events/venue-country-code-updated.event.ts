import { Uuid } from '@/shared/value-objects/uuid.vo';

export class VenueCountryCodeUpdatedEvent {
  constructor(
    public readonly venueId: Uuid,
    public readonly oldCountryCode: string | undefined,
    public readonly newCountryCode: string | undefined,
  ) {}
}
