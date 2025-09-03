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
    p.id = aggregate.getId().value;
    p.event = aggregate.getEventInfo();
    p.venue = aggregate.getVenueInfo();
    p.ticket = {
      ...aggregate.getTicketInfo(),
      faceValue: aggregate.getTicketInfo().faceValue.toJSON(),
      listingPrice: aggregate.getTicketInfo().listingPrice.toJSON(),
      status: aggregate.getTicketInfo().status.value,
    };
    p.status = status;
    p.createdAt = aggregate.getCreatedAt().toISOString();
    p.updatedAt = aggregate.getUpdatedAt().toISOString();
    return p;
  }

  static fromAggregates(aggregates: ListingAggregate[], statuses?: ('free' | 'locked')[]): ListingPresenter[] {
    if (statuses && statuses.length === aggregates.length) {
      return aggregates.map((agg, i) => ListingPresenter.fromAggregate(agg, statuses[i]));
    }
    return aggregates.map(agg => ListingPresenter.fromAggregate(agg));
  }
}


