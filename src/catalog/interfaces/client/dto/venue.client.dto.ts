/**
 * Venue DTO for cross-BC communication
 * 
 * This DTO represents venue data that can be safely shared
 * with other bounded contexts without exposing domain internals.
 */
export class VenueClientDto {
  constructor(
    public readonly id: string,
    public readonly name: string,
    public readonly address?: string,
    public readonly city?: string,
    public readonly capacity?: number,
    public readonly countryCode?: string,
  ) {}
}
