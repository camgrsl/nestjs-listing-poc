import { Body, Controller, Post } from '@nestjs/common';
import { CreateEventUseCase } from '@/catalog/application/usecases/event.create.usecase';
import { CreateEventRequest } from './requests/create-event.request';

@Controller('events')
export class EventCommandController {
  constructor(private readonly createEventUseCase: CreateEventUseCase) {}

  @Post()
  async createEvent(@Body() request: CreateEventRequest): Promise<{ id: string }> {
    const eventId = await this.createEventUseCase.execute({
      title: request.title,
      startsAt: request.startsAt ? new Date(request.startsAt) : undefined,
      venueId: request.venueId,
      artistIds: request.artistIds,
    });

    return { id: eventId };
  }
}
