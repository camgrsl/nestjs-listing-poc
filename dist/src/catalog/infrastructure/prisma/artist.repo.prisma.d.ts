import { EventPublisher } from '@nestjs/cqrs';
import { ArtistRepository, ArtistSearchCriteria } from '@/catalog/domain/repositories/artist.repo';
import { ArtistAggregate } from '@/catalog/domain/aggregates/artist.aggregate';
import { CatalogPrismaService } from './prisma.service';
import { Uuid } from '@/shared/value-objects/uuid.vo';
import { BaseRepository } from '@/shared/infrastructure/repositories/base.repository';
export declare class ArtistRepositoryPrisma extends BaseRepository<ArtistAggregate> implements ArtistRepository {
    private readonly prisma;
    constructor(prisma: CatalogPrismaService, eventPublisher: EventPublisher);
    save(artist: ArtistAggregate): Promise<void>;
    protected performSave(artist: ArtistAggregate): Promise<void>;
    findById(id: Uuid): Promise<ArtistAggregate | null>;
    findMany(criteria?: ArtistSearchCriteria): Promise<ArtistAggregate[]>;
    delete(id: Uuid): Promise<void>;
}
