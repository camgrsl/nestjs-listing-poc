import { EventPublisher } from '@nestjs/cqrs';
import { EventRepository, EventSearchCriteria } from '@/catalog/domain/repositories/event.repo';
import { EventAggregate } from '@/catalog/domain/aggregates/event.aggregate';
import { CatalogPrismaService } from './prisma.service';
import { Uuid } from '@/shared/value-objects/uuid.vo';
import { BaseRepository } from '@/shared/infrastructure/repositories/base.repository';
export declare class EventRepositoryPrisma extends BaseRepository<EventAggregate> implements EventRepository {
    private readonly prisma;
    constructor(prisma: CatalogPrismaService, eventPublisher: EventPublisher);
    save(event: EventAggregate): Promise<void>;
    protected performSave(event: EventAggregate): Promise<void>;
    findById(id: Uuid): Promise<EventAggregate | null>;
    findBySlug(slug: string): Promise<EventAggregate | null>;
    findMany(criteria?: EventSearchCriteria): Promise<EventAggregate[]>;
    delete(id: Uuid): Promise<void>;
}
