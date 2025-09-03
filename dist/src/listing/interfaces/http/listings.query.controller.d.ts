import type { ListingRepository, ListingSort } from '@/listing/domain/repositories/listing.repo';
import { ListingPresenter } from './presenters/listing.presenter';
import type { ListingLockPort } from '@/listing/application/ports/listing-lock.port';
export declare class ListingQueryController {
    private readonly listings;
    private readonly lockPort;
    constructor(listings: ListingRepository, lockPort: ListingLockPort);
    listByEvent(eventId: string, sort?: ListingSort, offset?: string, limit?: string): Promise<{
        items: ListingPresenter[];
        total: number;
        limit: number;
        offset: number;
        nextOffset: number | null;
        prevOffset: number | null;
    }>;
}
