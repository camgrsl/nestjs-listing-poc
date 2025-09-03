import { GetEventUseCase } from '@/catalog/application/usecases/event.get.usecase';
import { GetEventBySlugUseCase } from '@/catalog/application/usecases/event.get-by-slug.usecase';
import { ListEventsUseCase } from '@/catalog/application/usecases/event.list.usecase';
import { EventPresenter } from './presenters/event.presenter';
export declare class EventsQueryController {
    private readonly getEventUseCase;
    private readonly getEventBySlugUseCase;
    private readonly listEventsUseCase;
    constructor(getEventUseCase: GetEventUseCase, getEventBySlugUseCase: GetEventBySlugUseCase, listEventsUseCase: ListEventsUseCase);
    getEventBySlug(slug: string): Promise<EventPresenter>;
    getEvent(id: string): Promise<EventPresenter>;
    listEvents(venueId?: string, artistId?: string, startDate?: string, endDate?: string, limit?: string, offset?: string): Promise<EventPresenter[]>;
}
