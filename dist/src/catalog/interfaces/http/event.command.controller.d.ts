import { CreateEventUseCase } from '@/catalog/application/usecases/event.create.usecase';
import { CreateEventRequest } from './requests/create-event.request';
export declare class EventCommandController {
    private readonly createEventUseCase;
    constructor(createEventUseCase: CreateEventUseCase);
    createEvent(request: CreateEventRequest): Promise<{
        id: string;
    }>;
}
