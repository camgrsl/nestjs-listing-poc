import { ArtistAggregate } from '@/catalog/domain/aggregates/artist.aggregate';

export class ArtistPresenter {
  id: string;
  name: string;

  constructor(artist: ArtistAggregate) {
    this.id = artist.id.value;
    this.name = artist.name;
  }

  static fromAggregate(artist: ArtistAggregate): ArtistPresenter {
    return new ArtistPresenter(artist);
  }

  static fromAggregates(artists: ArtistAggregate[]): ArtistPresenter[] {
    return artists.map(artist => new ArtistPresenter(artist));
  }
}
