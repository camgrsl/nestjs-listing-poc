import { IEventHandler } from '@nestjs/cqrs';
import { TicketListedEvent } from '@/listing/domain/events/ticket-listed.event';
import type { ListingRepository } from '@/listing/domain/repositories/listing.repo';
import { CatalogClient } from '@/catalog/interfaces/client/catalog.client';
export declare class TicketListedHandler implements IEventHandler<TicketListedEvent> {
    private readonly listingRepository;
    private readonly catalogClient;
    constructor(listingRepository: ListingRepository, catalogClient: CatalogClient);
    handle(event: TicketListedEvent): Promise<void>;
}
