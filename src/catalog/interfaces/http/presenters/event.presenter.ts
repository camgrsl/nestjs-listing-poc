import { EventAggregate } from '@/catalog/domain/aggregates/event.aggregate';

export class EventPresenter {
  id: string;
  title: string;
  slug: string;
  startsAt?: string;
  venueId?: string;
  artistIds: string[];

  constructor(event: EventAggregate) {
    this.id = event.getId().value;
    this.title = event.getTitle();
    this.slug = event.getSlug();
    this.startsAt = event.getStartsAt()?.toISOString();
    this.venueId = event.getVenueId()?.value;
    this.artistIds = event.getArtistIds().map(id => id.value);
  }

  static fromAggregate(event: EventAggregate): EventPresenter {
    return new EventPresenter(event);
  }

  static fromAggregates(events: EventAggregate[]): EventPresenter[] {
    return events.map(event => new EventPresenter(event));
  }
}
