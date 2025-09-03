/**
 * Event DTO for cross-BC communication
 * 
 * This DTO represents event data that can be safely shared
 * with other bounded contexts without exposing domain internals.
 */
export class EventClientDto {
  constructor(
    public readonly id: string,
    public readonly title: string,
    public readonly slug: string,
    public readonly startsAt?: Date,
    public readonly venueId?: string,
    public readonly artistIds: string[] = [],
  ) {}
}
