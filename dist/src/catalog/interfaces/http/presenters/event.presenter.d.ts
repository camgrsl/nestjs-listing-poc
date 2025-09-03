import { EventAggregate } from '@/catalog/domain/aggregates/event.aggregate';
export declare class EventPresenter {
    id: string;
    title: string;
    slug: string;
    startsAt?: string;
    venueId?: string;
    artistIds: string[];
    constructor(event: EventAggregate);
    static fromAggregate(event: EventAggregate): EventPresenter;
    static fromAggregates(events: EventAggregate[]): EventPresenter[];
}
