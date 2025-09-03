import { EventAggregate } from '@/catalog/domain/aggregates/event.aggregate';

export class EventPresenter {
  id: string;
  title: string;
  slug: string;
  startsAt?: string;
  venueId?: string;
  artistIds: string[];

  constructor(event: EventAggregate) {
    this.id = event.id.value;
    this.title = event.title;
    this.slug = event.slug;
    this.startsAt = event.startsAt?.toISOString();
    this.venueId = event.venueId?.value;
    this.artistIds = event.artistIds.map(id => id.value);
  }

  static fromAggregate(event: EventAggregate): EventPresenter {
    return new EventPresenter(event);
  }

  static fromAggregates(events: EventAggregate[]): EventPresenter[] {
    return events.map(event => new EventPresenter(event));
  }
}
