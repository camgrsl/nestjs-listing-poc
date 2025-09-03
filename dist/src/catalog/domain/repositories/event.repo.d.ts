import { EventAggregate } from '@/catalog/domain/aggregates/event.aggregate';
import { Uuid } from '@/shared/value-objects/uuid.vo';
export interface EventRepository {
    save(event: EventAggregate): Promise<void>;
    findById(id: Uuid): Promise<EventAggregate | null>;
    findBySlug(slug: string): Promise<EventAggregate | null>;
    findMany(criteria?: EventSearchCriteria): Promise<EventAggregate[]>;
    delete(id: Uuid): Promise<void>;
}
export interface EventSearchCriteria {
    venueId?: Uuid;
    artistId?: Uuid;
    startDate?: Date;
    endDate?: Date;
    limit?: number;
    offset?: number;
}
export declare const EVENT_REPOSITORY: unique symbol;
