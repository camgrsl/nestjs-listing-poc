import { Body, Controller, Post } from '@nestjs/common';
import { CreateArtistUseCase } from '@/catalog/application/usecases/artist.create.usecase';
import { CreateArtistRequest } from './requests/create-artist.request';

@Controller('artists')
export class ArtistCommandController {
  constructor(private readonly createArtistUseCase: CreateArtistUseCase) {}

  @Post()
  async createArtist(@Body() request: CreateArtistRequest): Promise<{ id: string }> {
    const artistId = await this.createArtistUseCase.execute({
      name: request.name,
    });

    return { id: artistId };
  }
}
