import { ListingAggregate } from '@/listing/domain/aggregates/listing.aggregate';

export class ListingPresenter {
  id: string;
  event: any;
  venue: any;
  ticket: any;
  status: 'free' | 'locked';
  createdAt: string;
  updatedAt: string;

  static fromAggregate(aggregate: ListingAggregate, status: 'free' | 'locked' = 'free'): ListingPresenter {
    const p = new ListingPresenter();
    p.id = aggregate.id.value;
    p.event = aggregate.eventInfo;
    p.venue = aggregate.venueInfo;
    p.ticket = {
      ...aggregate.ticketInfo,
      faceValue: aggregate.ticketInfo.faceValue.toJSON(),
      listingPrice: aggregate.ticketInfo.listingPrice.toJSON(),
      status: aggregate.ticketInfo.status.value,
    };
    p.status = status;
    p.createdAt = aggregate.createdAt.toISOString();
    p.updatedAt = aggregate.updatedAt.toISOString();
    return p;
  }

  static fromAggregates(aggregates: ListingAggregate[], statuses?: ('free' | 'locked')[]): ListingPresenter[] {
    if (statuses && statuses.length === aggregates.length) {
      return aggregates.map((agg, i) => ListingPresenter.fromAggregate(agg, statuses[i]));
    }
    return aggregates.map(agg => ListingPresenter.fromAggregate(agg));
  }
}


