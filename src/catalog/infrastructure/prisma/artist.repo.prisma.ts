import { Injectable } from '@nestjs/common';
import { EventPublisher } from '@nestjs/cqrs';
import { ArtistRepository, ArtistSearchCriteria } from '@/catalog/domain/repositories/artist.repo';
import { ArtistAggregate } from '@/catalog/domain/aggregates/artist.aggregate';
import { CatalogPrismaService } from './prisma.service';
import { Uuid } from '@/shared/value-objects/uuid.vo';
import { BaseRepository } from '@/shared/infrastructure/repositories/base.repository';

@Injectable()
export class ArtistRepositoryPrisma extends BaseRepository<ArtistAggregate> implements ArtistRepository {
  constructor(
    private readonly prisma: CatalogPrismaService,
    eventPublisher: EventPublisher,
  ) {
    super(eventPublisher);
  }

  async save(artist: ArtistAggregate): Promise<void> {
    await this.saveAndPublishEvents(artist);
  }

  protected async performSave(artist: ArtistAggregate): Promise<void> {
    await this.prisma.artist.upsert({
      where: { id: artist.getId().value },
      create: {
        id: artist.getId().value,
        name: artist.getName(),
      },
      update: {
        name: artist.getName(),
      },
    });
  }

  async findById(id: Uuid): Promise<ArtistAggregate | null> {
    const artist = await this.prisma.artist.findUnique({
      where: { id: id.value },
    });

    if (!artist) {
      return null;
    }

    return ArtistAggregate.fromPersistence(
      Uuid.create(artist.id),
      artist.name,
    );
  }

  async findMany(criteria: ArtistSearchCriteria = {}): Promise<ArtistAggregate[]> {
    const where: any = {};

    if (criteria.name) {
      where.name = {
        contains: criteria.name,
        mode: 'insensitive',
      };
    }

    const artists = await this.prisma.artist.findMany({
      where,
      take: criteria.limit,
      skip: criteria.offset,
      orderBy: { name: 'asc' },
    });

    return artists.map(artist =>
      ArtistAggregate.fromPersistence(
        Uuid.create(artist.id),
        artist.name,
      ),
    );
  }

  async delete(id: Uuid): Promise<void> {
    await this.prisma.artist.delete({
      where: { id: id.value },
    });
  }
}
