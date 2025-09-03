import { ArtistAggregate } from '@/catalog/domain/aggregates/artist.aggregate';
export declare class ArtistPresenter {
    id: string;
    name: string;
    constructor(artist: ArtistAggregate);
    static fromAggregate(artist: ArtistAggregate): ArtistPresenter;
    static fromAggregates(artists: ArtistAggregate[]): ArtistPresenter[];
}
