import { VenueAggregate } from '@/catalog/domain/aggregates/venue.aggregate';

export class VenuePresenter {
  id: string;
  name: string;
  address?: string;
  city?: string;
  capacity?: number;
  countryCode?: string;

  constructor(venue: VenueAggregate) {
    this.id = venue.id.value;
    this.name = venue.name;
    this.address = venue.address;
    this.city = venue.city;
    this.capacity = venue.capacity;
    this.countryCode = venue.countryCode;
  }

  static fromAggregate(venue: VenueAggregate): VenuePresenter {
    return new VenuePresenter(venue);
  }

  static fromAggregates(venues: VenueAggregate[]): VenuePresenter[] {
    return venues.map(venue => new VenuePresenter(venue));
  }
}
