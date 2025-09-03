import { AggregateRoot } from '@nestjs/cqrs';
import { Uuid } from '@/shared/value-objects/uuid.vo';
import { ArtistCreatedEvent } from '@/catalog/domain/events/artist-created.event';
import { ArtistNameUpdatedEvent } from '@/catalog/domain/events/artist-name-updated.event';

export class ArtistAggregate extends AggregateRoot {
  private constructor(
    private readonly _id: Uuid,
    private _name: string,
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

  get id(): Uuid {
    return this._id;
  }

  get name(): string {
    return this._name;
  }

  updateName(name: string): void {
    if (!name?.trim()) {
      throw new Error('Artist name is required');
    }
    
    const oldName = this._name;
    const newName = name.trim();
    
    if (oldName !== newName) {
      this._name = newName;
      this.apply(new ArtistNameUpdatedEvent(this._id, oldName, newName));
    }
  }
}
