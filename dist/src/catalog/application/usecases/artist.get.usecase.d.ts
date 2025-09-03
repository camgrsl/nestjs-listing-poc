import { ArtistAggregate } from '@/catalog/domain/aggregates/artist.aggregate';
import type { ArtistRepository } from '@/catalog/domain/repositories/artist.repo';
export declare class GetArtistUseCase {
    private readonly artistRepository;
    constructor(artistRepository: ArtistRepository);
    execute(artistId: string): Promise<ArtistAggregate>;
}
