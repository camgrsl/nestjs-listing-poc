import { AggregateRoot } from '@nestjs/cqrs';
import { Uuid } from '@/shared/value-objects/uuid.vo';
import { ArtistCreatedEvent } from '@/catalog/domain/events/artist-created.event';
import { ArtistNameUpdatedEvent } from '@/catalog/domain/events/artist-name-updated.event';

export class ArtistAggregate extends AggregateRoot {
  private constructor(
    private readonly id: Uuid,
    private name: string,
  ) {
    super();
  }

  static create(id: Uuid, name: string): ArtistAggregate {
    if (!name?.trim()) {
      throw new Error('Artist name is required');
    }

    const artist = new ArtistAggregate(id, name.trim());
    artist.apply(new ArtistCreatedEvent(id, name.trim()));
    return artist;
  }

  static fromPersistence(id: Uuid, name: string): ArtistAggregate {
    return new ArtistAggregate(id, name);
  }

  getId(): Uuid {
    return this.id;
  }

  getName(): string {
    return this.name;
  }

  updateName(name: string): void {
    if (!name?.trim()) {
      throw new Error('Artist name is required');
    }
    
    const oldName = this.name;
    const newName = name.trim();
    
    if (oldName !== newName) {
      this.name = newName;
      this.apply(new ArtistNameUpdatedEvent(this.id, oldName, newName));
    }
  }
}
