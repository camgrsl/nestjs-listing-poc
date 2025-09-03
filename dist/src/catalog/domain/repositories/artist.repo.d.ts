import { ArtistAggregate } from '@/catalog/domain/aggregates/artist.aggregate';
import { Uuid } from '@/shared/value-objects/uuid.vo';
export interface ArtistRepository {
    save(artist: ArtistAggregate): Promise<void>;
    findById(id: Uuid): Promise<ArtistAggregate | null>;
    findMany(criteria?: ArtistSearchCriteria): Promise<ArtistAggregate[]>;
    delete(id: Uuid): Promise<void>;
}
export interface ArtistSearchCriteria {
    name?: string;
    limit?: number;
    offset?: number;
}
export declare const ARTIST_REPOSITORY: unique symbol;
