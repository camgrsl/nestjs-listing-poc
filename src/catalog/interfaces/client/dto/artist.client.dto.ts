/**
 * Artist DTO for cross-BC communication
 * 
 * This DTO represents artist data that can be safely shared
 * with other bounded contexts without exposing domain internals.
 */
export class ArtistClientDto {
  constructor(
    public readonly id: string,
    public readonly name: string,
  ) {}
}
