import { ArtistAggregate } from '@/catalog/domain/aggregates/artist.aggregate';
import type { ArtistRepository } from '@/catalog/domain/repositories/artist.repo';
export interface ListArtistsQuery {
    name?: string;
    limit?: number;
    offset?: number;
}
export declare class ListArtistsUseCase {
    private readonly artistRepository;
    constructor(artistRepository: ArtistRepository);
    execute(query?: ListArtistsQuery): Promise<ArtistAggregate[]>;
}
