import { Controller, Get, Param, Query } from '@nestjs/common';
import { GetArtistUseCase } from '@/catalog/application/usecases/artist.get.usecase';
import { ListArtistsUseCase } from '@/catalog/application/usecases/artist.list.usecase';
import { ArtistPresenter } from './presenters/artist.presenter';

@Controller('artists')
export class ArtistsQueryController {
  constructor(
    private readonly getArtistUseCase: GetArtistUseCase,
    private readonly listArtistsUseCase: ListArtistsUseCase,
  ) {}

  @Get(':id')
  async getArtist(@Param('id') id: string): Promise<ArtistPresenter> {
    const artist = await this.getArtistUseCase.execute(id);
    return ArtistPresenter.fromAggregate(artist);
  }

  @Get()
  async listArtists(
    @Query('name') name?: string,
    @Query('limit') limit?: string,
    @Query('offset') offset?: string,
  ): Promise<ArtistPresenter[]> {
    const artists = await this.listArtistsUseCase.execute({
      name,
      limit: limit ? parseInt(limit, 10) : undefined,
      offset: offset ? parseInt(offset, 10) : undefined,
    });

    return ArtistPresenter.fromAggregates(artists);
  }
}
