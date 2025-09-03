import { VenueAggregate } from '@/catalog/domain/aggregates/venue.aggregate';

export class VenuePresenter {
  id: string;
  name: string;
  address?: string;
  city?: string;
  capacity?: number;
  countryCode?: string;

  constructor(venue: VenueAggregate) {
    this.id = venue.getId().value;
    this.name = venue.getName();
    this.address = venue.getAddress();
    this.city = venue.getCity();
    this.capacity = venue.getCapacity();
    this.countryCode = venue.getCountryCode();
  }

  static fromAggregate(venue: VenueAggregate): VenuePresenter {
    return new VenuePresenter(venue);
  }

  static fromAggregates(venues: VenueAggregate[]): VenuePresenter[] {
    return venues.map(venue => new VenuePresenter(venue));
  }
}
