import { ListingAggregate } from '@/listing/domain/aggregates/listing.aggregate';
export declare class ListingPresenter {
    id: string;
    event: any;
    venue: any;
    ticket: any;
    status: 'free' | 'locked';
    createdAt: string;
    updatedAt: string;
    static fromAggregate(aggregate: ListingAggregate, status?: 'free' | 'locked'): ListingPresenter;
    static fromAggregates(aggregates: ListingAggregate[], statuses?: ('free' | 'locked')[]): ListingPresenter[];
}
