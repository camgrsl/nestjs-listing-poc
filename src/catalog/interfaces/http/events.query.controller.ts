import { Controller, Get, Param, Query } from '@nestjs/common';
import { GetEventUseCase } from '@/catalog/application/usecases/event.get.usecase';
import { GetEventBySlugUseCase } from '@/catalog/application/usecases/event.get-by-slug.usecase';
import { ListEventsUseCase } from '@/catalog/application/usecases/event.list.usecase';
import { EventPresenter } from './presenters/event.presenter';

@Controller('events')
export class EventsQueryController {
  constructor(
    private readonly getEventUseCase: GetEventUseCase,
    private readonly getEventBySlugUseCase: GetEventBySlugUseCase,
    private readonly listEventsUseCase: ListEventsUseCase,
  ) {}

  @Get('slug/:slug')
  async getEventBySlug(@Param('slug') slug: string): Promise<EventPresenter> {
    const event = await this.getEventBySlugUseCase.execute(slug);
    return EventPresenter.fromAggregate(event);
  }

  @Get(':id')
  async getEvent(@Param('id') id: string): Promise<EventPresenter> {
    const event = await this.getEventUseCase.execute(id);
    return EventPresenter.fromAggregate(event);
  }

  @Get()
  async listEvents(
    @Query('venueId') venueId?: string,
    @Query('artistId') artistId?: string,
    @Query('startDate') startDate?: string,
    @Query('endDate') endDate?: string,
    @Query('limit') limit?: string,
    @Query('offset') offset?: string,
  ): Promise<EventPresenter[]> {
    const events = await this.listEventsUseCase.execute({
      venueId,
      artistId,
      startDate: startDate ? new Date(startDate) : undefined,
      endDate: endDate ? new Date(endDate) : undefined,
      limit: limit ? parseInt(limit, 10) : undefined,
      offset: offset ? parseInt(offset, 10) : undefined,
    });

    return EventPresenter.fromAggregates(events);
  }
}
