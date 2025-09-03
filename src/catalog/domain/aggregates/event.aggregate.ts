import { AggregateRoot } from '@nestjs/cqrs';
import { Uuid } from '@/shared/value-objects/uuid.vo';
import { SlugUtil } from '@/shared/utils/slug.util';
import { EventCreatedEvent } from '@/catalog/domain/events/event-created.event';
import { EventTitleUpdatedEvent } from '@/catalog/domain/events/event-title-updated.event';
import { EventSlugUpdatedEvent } from '@/catalog/domain/events/event-slug-updated.event';
import { EventStartTimeUpdatedEvent } from '@/catalog/domain/events/event-start-time-updated.event';
import { EventVenueAssignedEvent } from '@/catalog/domain/events/event-venue-assigned.event';
import { EventArtistAddedEvent } from '@/catalog/domain/events/event-artist-added.event';
import { EventArtistRemovedEvent } from '@/catalog/domain/events/event-artist-removed.event';

export class EventAggregate extends AggregateRoot {
  private constructor(
    private readonly _id: Uuid,
    private _title: string,
    private _slug: string,
    private _startsAt?: Date,
    private _venueId?: Uuid,
    private _artistIds: Uuid[] = [],
  ) {
    super();
  }

  static create(
    id: Uuid,
    title: string,
    startsAt?: Date,
    venueId?: Uuid,
    artistIds: Uuid[] = [],
  ): EventAggregate {
    if (!title?.trim()) {
      throw new Error('Event title is required');
    }
    if (startsAt && startsAt < new Date()) {
      throw new Error('Event start time cannot be in the past');
    }

    const trimmedTitle = title.trim();
    const slug = SlugUtil.generate(trimmedTitle);
    
    const event = new EventAggregate(id, trimmedTitle, slug, startsAt, venueId, [...artistIds]);
    event.apply(new EventCreatedEvent(id, trimmedTitle, startsAt, venueId, [...artistIds]));
    return event;
  }

  static fromPersistence(
    id: Uuid,
    title: string,
    slug: string,
    startsAt?: Date,
    venueId?: Uuid,
    artistIds: Uuid[] = [],
  ): EventAggregate {
    return new EventAggregate(id, title, slug, startsAt, venueId, [...artistIds]);
  }

  get id(): Uuid {
    return this._id;
  }

  get title(): string {
    return this._title;
  }

  get slug(): string {
    return this._slug;
  }

  get startsAt(): Date | undefined {
    return this._startsAt;
  }

  get venueId(): Uuid | undefined {
    return this._venueId;
  }

  get artistIds(): Uuid[] {
    return [...this._artistIds];
  }

  updateTitle(title: string): void {
    if (!title?.trim()) {
      throw new Error('Event title is required');
    }
    
    const oldTitle = this._title;
    const newTitle = title.trim();
    
    if (oldTitle !== newTitle) {
      const oldSlug = this._slug;
      const newSlug = SlugUtil.generate(newTitle);
      
      this._title = newTitle;
      this._slug = newSlug;
      
      this.apply(new EventTitleUpdatedEvent(this._id, oldTitle, newTitle));
      
      if (oldSlug !== newSlug) {
        this.apply(new EventSlugUpdatedEvent(this._id, oldSlug, newSlug));
      }
    }
  }

  updateStartTime(startsAt: Date): void {
    if (startsAt < new Date()) {
      throw new Error('Event start time cannot be in the past');
    }
    
    const oldStartsAt = this._startsAt;
    this._startsAt = startsAt;
    this.apply(new EventStartTimeUpdatedEvent(this._id, oldStartsAt, startsAt));
  }

  assignVenue(venueId: Uuid): void {
    this._venueId = venueId;
    this.apply(new EventVenueAssignedEvent(this._id, venueId));
  }

  addArtist(artistId: Uuid): void {
    if (!this._artistIds.some(id => id.equals(artistId))) {
      this._artistIds.push(artistId);
      this.apply(new EventArtistAddedEvent(this._id, artistId));
    }
  }

  removeArtist(artistId: Uuid): void {
    const wasRemoved = this._artistIds.some(id => id.equals(artistId));
    this._artistIds = this._artistIds.filter(id => !id.equals(artistId));
    
    if (wasRemoved) {
      this.apply(new EventArtistRemovedEvent(this._id, artistId));
    }
  }
}
