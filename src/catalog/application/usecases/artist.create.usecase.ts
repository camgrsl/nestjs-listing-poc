import { Inject, Injectable } from '@nestjs/common';
import { ArtistAggregate } from '@/catalog/domain/aggregates/artist.aggregate';
import type { ArtistRepository } from '@/catalog/domain/repositories/artist.repo';
import { ARTIST_REPOSITORY } from '@/catalog/domain/repositories/artist.repo';
import { Uuid } from '@/shared/value-objects/uuid.vo';

export interface CreateArtistCommand {
  name: string;
}

@Injectable()
export class CreateArtistUseCase {
  constructor(
    @Inject(ARTIST_REPOSITORY)
    private readonly artistRepository: ArtistRepository,
  ) {}

  async execute(command: CreateArtistCommand): Promise<string> {
    const artistId = Uuid.generate();
    const artist = ArtistAggregate.create(artistId, command.name);

    await this.artistRepository.save(artist);

    return artistId.value;
  }
}
