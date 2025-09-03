import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { ArtistAggregate } from '@/catalog/domain/aggregates/artist.aggregate';
import type { ArtistRepository } from '@/catalog/domain/repositories/artist.repo';
import { ARTIST_REPOSITORY } from '@/catalog/domain/repositories/artist.repo';
import { Uuid } from '@/shared/value-objects/uuid.vo';

@Injectable()
export class GetArtistUseCase {
  constructor(
    @Inject(ARTIST_REPOSITORY)
    private readonly artistRepository: ArtistRepository,
  ) {}

  async execute(artistId: string): Promise<ArtistAggregate> {
    const artistIdUuid = Uuid.create(artistId);
    const artist = await this.artistRepository.findById(artistIdUuid);
    
    if (!artist) {
      throw new NotFoundException(`Artist with ID ${artistId} not found`);
    }

    return artist;
  }
}
