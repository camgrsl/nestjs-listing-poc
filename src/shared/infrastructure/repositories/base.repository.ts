import { EventPublisher } from '@nestjs/cqrs';
import { AggregateRoot } from '@nestjs/cqrs';

/**
 * BaseRepository
 * 
 * Abstract base class for repositories that need to publish domain events.
 * Handles the event publishing concern at the repository level, keeping
 * use cases focused on business logic orchestration.
 */
export abstract class BaseRepository<T extends AggregateRoot> {
  constructor(protected readonly eventPublisher: EventPublisher) {}

  /**
   * Saves an aggregate and publishes its domain events.
   * This method should be called by concrete repository implementations
   * after persisting the aggregate to the database.
   */
  protected async saveAndPublishEvents(aggregate: T): Promise<void> {
    // Merge event publisher context with the aggregate
    const aggregateWithEvents = this.eventPublisher.mergeObjectContext(aggregate);
    
    // Perform the actual save operation (implemented by concrete repositories)
    await this.performSave(aggregateWithEvents);
    
    // Commit and publish all recorded domain events
    aggregateWithEvents.commit();
  }

  /**
   * Abstract method that concrete repositories must implement
   * to handle the actual persistence logic.
   */
  protected abstract performSave(aggregate: T): Promise<void>;
}

