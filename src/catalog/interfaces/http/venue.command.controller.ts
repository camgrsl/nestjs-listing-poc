import { Body, Controller, Post } from '@nestjs/common';
import { CreateVenueUseCase } from '@/catalog/application/usecases/venue.create.usecase';
import { CreateVenueRequest } from './requests/create-venue.request';

@Controller('venues')
export class VenueCommandController {
  constructor(private readonly createVenueUseCase: CreateVenueUseCase) {}

  @Post()
  async createVenue(@Body() request: CreateVenueRequest): Promise<{ id: string }> {
    const venueId = await this.createVenueUseCase.execute({
      name: request.name,
      address: request.address,
      city: request.city,
      capacity: request.capacity,
      countryCode: request.countryCode,
    });

    return { id: venueId };
  }
}
