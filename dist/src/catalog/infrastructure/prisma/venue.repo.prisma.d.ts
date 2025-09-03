import { EventPublisher } from '@nestjs/cqrs';
import { VenueRepository, VenueSearchCriteria } from '@/catalog/domain/repositories/venue.repo';
import { VenueAggregate } from '@/catalog/domain/aggregates/venue.aggregate';
import { CatalogPrismaService } from './prisma.service';
import { Uuid } from '@/shared/value-objects/uuid.vo';
import { BaseRepository } from '@/shared/infrastructure/repositories/base.repository';
export declare class VenueRepositoryPrisma extends BaseRepository<VenueAggregate> implements VenueRepository {
    private readonly prisma;
    constructor(prisma: CatalogPrismaService, eventPublisher: EventPublisher);
    save(venue: VenueAggregate): Promise<void>;
    protected performSave(venue: VenueAggregate): Promise<void>;
    findById(id: Uuid): Promise<VenueAggregate | null>;
    findMany(criteria?: VenueSearchCriteria): Promise<VenueAggregate[]>;
    delete(id: Uuid): Promise<void>;
}
