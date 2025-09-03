import { Controller, Get, Param, Query } from '@nestjs/common';
import { GetVenueUseCase } from '@/catalog/application/usecases/venue.get.usecase';
import { ListVenuesUseCase } from '@/catalog/application/usecases/venue.list.usecase';
import { VenuePresenter } from './presenters/venue.presenter';

@Controller('venues')
export class VenuesQueryController {
  constructor(
    private readonly getVenueUseCase: GetVenueUseCase,
    private readonly listVenuesUseCase: ListVenuesUseCase,
  ) {}

  @Get(':id')
  async getVenue(@Param('id') id: string): Promise<VenuePresenter> {
    const venue = await this.getVenueUseCase.execute(id);
    return VenuePresenter.fromAggregate(venue);
  }

  @Get()
  async listVenues(
    @Query('name') name?: string,
    @Query('city') city?: string,
    @Query('countryCode') countryCode?: string,
    @Query('limit') limit?: string,
    @Query('offset') offset?: string,
  ): Promise<VenuePresenter[]> {
    const venues = await this.listVenuesUseCase.execute({
      name,
      city,
      countryCode,
      limit: limit ? parseInt(limit, 10) : undefined,
      offset: offset ? parseInt(offset, 10) : undefined,
    });

    return VenuePresenter.fromAggregates(venues);
  }
}
