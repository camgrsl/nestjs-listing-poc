import { Controller, Get, Param, Query, Inject } from '@nestjs/common';
import { LISTING_REPOSITORY } from '@/listing/domain/repositories/listing.repo';
import type { ListingRepository, ListingSort } from '@/listing/domain/repositories/listing.repo';
import { Uuid } from '@/shared/value-objects/uuid.vo';
import { ListingPresenter } from './presenters/listing.presenter';
import { LISTING_LOCK_PORT } from '@/listing/application/ports/listing-lock.port';
import type { ListingLockPort } from '@/listing/application/ports/listing-lock.port';

@Controller('events/:eventId/listings')
export class ListingQueryController {
  constructor(
    @Inject(LISTING_REPOSITORY)
    private readonly listings: ListingRepository,
    @Inject(LISTING_LOCK_PORT)
    private readonly lockPort: ListingLockPort
  ) {}

  @Get()
  async listByEvent(
    @Param('eventId') eventId: string,
    @Query('sort') sort?: ListingSort,
    @Query('offset') offset?: string,
    @Query('limit') limit?: string,
  ): Promise<{ items: ListingPresenter[]; total: number; limit: number; offset: number; nextOffset: number | null; prevOffset: number | null; }> {
    const parsedOffset = offset ? parseInt(offset, 10) : 0;
    const parsedLimit = limit ? Math.min(parseInt(limit, 10), 100) : 20;
    const eventUuid = Uuid.create(eventId);
    const [aggregates, total] = await Promise.all([
      this.listings.findByEventId(eventUuid, {
        sort: sort ?? 'price_asc',
        offset: parsedOffset,
        limit: parsedLimit,
      }),
      this.listings.countByEventId(eventUuid),
    ]);
    const statuses = await Promise.all(
      aggregates.map(async agg => (await this.lockPort.isLocked(agg.getId())) ? 'locked' : 'free')
    );
    const items = ListingPresenter.fromAggregates(aggregates, statuses);
    const nextOffset = parsedOffset + parsedLimit < total ? parsedOffset + parsedLimit : null;
    const prevOffset = parsedOffset - parsedLimit >= 0 ? parsedOffset - parsedLimit : (parsedOffset > 0 ? 0 : null);
    return { items, total, limit: parsedLimit, offset: parsedOffset, nextOffset, prevOffset };
  }
}


