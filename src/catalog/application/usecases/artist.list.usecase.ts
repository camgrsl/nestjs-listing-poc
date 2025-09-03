import { Inject, Injectable } from '@nestjs/common';
import { ArtistAggregate } from '@/catalog/domain/aggregates/artist.aggregate';
import type { ArtistRepository, ArtistSearchCriteria } from '@/catalog/domain/repositories/artist.repo';
import { ARTIST_REPOSITORY } from '@/catalog/domain/repositories/artist.repo';

export interface ListArtistsQuery {
  name?: string;
  limit?: number;
  offset?: number;
}

@Injectable()
export class ListArtistsUseCase {
  constructor(
    @Inject(ARTIST_REPOSITORY)
    private readonly artistRepository: ArtistRepository,
  ) {}

  async execute(query: ListArtistsQuery = {}): Promise<ArtistAggregate[]> {
    const criteria: ArtistSearchCriteria = {
      name: query.name,
      limit: query.limit || 50,
      offset: query.offset || 0,
    };

    return await this.artistRepository.findMany(criteria);
  }
}
