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
    private readonly id: Uuid,
    private title: string,
    private slug: string,
    private startsAt?: Date,
    private venueId?: Uuid,
    private artistIds: Uuid[] = [],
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

  getId(): Uuid {
    return this.id;
  }

  getTitle(): string {
    return this.title;
  }

  getSlug(): string {
    return this.slug;
  }

  getStartsAt(): Date | undefined {
    return this.startsAt;
  }

  getVenueId(): Uuid | undefined {
    return this.venueId;
  }

  getArtistIds(): Uuid[] {
    return [...this.artistIds];
  }

  updateTitle(title: string): void {
    if (!title?.trim()) {
      throw new Error('Event title is required');
    }
    
    const oldTitle = this.title;
    const newTitle = title.trim();
    
    if (oldTitle !== newTitle) {
      const oldSlug = this.slug;
      const newSlug = SlugUtil.generate(newTitle);
      
      this.title = newTitle;
      this.slug = newSlug;
      
      this.apply(new EventTitleUpdatedEvent(this.id, oldTitle, newTitle));
      
      if (oldSlug !== newSlug) {
        this.apply(new EventSlugUpdatedEvent(this.id, oldSlug, newSlug));
      }
    }
  }

  updateStartTime(startsAt: Date): void {
    if (startsAt < new Date()) {
      throw new Error('Event start time cannot be in the past');
    }
    
    const oldStartsAt = this.startsAt;
    this.startsAt = startsAt;
    this.apply(new EventStartTimeUpdatedEvent(this.id, oldStartsAt, startsAt));
  }

  assignVenue(venueId: Uuid): void {
    this.venueId = venueId;
    this.apply(new EventVenueAssignedEvent(this.id, venueId));
  }

  addArtist(artistId: Uuid): void {
    if (!this.artistIds.some(id => id.equals(artistId))) {
      this.artistIds.push(artistId);
      this.apply(new EventArtistAddedEvent(this.id, artistId));
    }
  }

  removeArtist(artistId: Uuid): void {
    const wasRemoved = this.artistIds.some(id => id.equals(artistId));
    this.artistIds = this.artistIds.filter(id => !id.equals(artistId));
    
    if (wasRemoved) {
      this.apply(new EventArtistRemovedEvent(this.id, artistId));
    }
  }
}
