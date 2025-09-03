import { EventPublisher } from '@nestjs/cqrs';
import { TicketRepository, TicketSearchCriteria } from '@/listing/domain/repositories/ticket.repo';
import { TicketAggregate } from '@/listing/domain/aggregates/ticket.aggregate';
import { Uuid } from '@/shared/value-objects/uuid.vo';
import { BaseRepository } from '@/shared/infrastructure/repositories/base.repository';
import { CatalogPrismaService } from '@/catalog/infrastructure/prisma/prisma.service';
export declare class TicketRepositoryPrisma extends BaseRepository<TicketAggregate> implements TicketRepository {
    private readonly prisma;
    constructor(prisma: CatalogPrismaService, eventPublisher: EventPublisher);
    save(ticket: TicketAggregate): Promise<void>;
    protected performSave(ticket: TicketAggregate): Promise<void>;
    findById(id: Uuid): Promise<TicketAggregate | null>;
    findByEventId(eventId: Uuid): Promise<TicketAggregate[]>;
    findByType(type: string): Promise<TicketAggregate[]>;
    findByPriceRange(minPrice: number, maxPrice: number, currency: string): Promise<TicketAggregate[]>;
    findMany(criteria?: TicketSearchCriteria): Promise<TicketAggregate[]>;
    delete(id: Uuid): Promise<void>;
    exists(id: Uuid): Promise<boolean>;
}
