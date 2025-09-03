import { EventPublisher } from '@nestjs/cqrs';
import { AggregateRoot } from '@nestjs/cqrs';
export declare abstract class BaseRepository<T extends AggregateRoot> {
    protected readonly eventPublisher: EventPublisher;
    constructor(eventPublisher: EventPublisher);
    protected saveAndPublishEvents(aggregate: T): Promise<void>;
    protected abstract performSave(aggregate: T): Promise<void>;
}
