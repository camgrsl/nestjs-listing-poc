import { Injectable } from '@nestjs/common';
import { EventPublisher } from '@nestjs/cqrs';
import { VenueRepository, VenueSearchCriteria } from '@/catalog/domain/repositories/venue.repo';
import { VenueAggregate } from '@/catalog/domain/aggregates/venue.aggregate';
import { CatalogPrismaService } from './prisma.service';
import { Uuid } from '@/shared/value-objects/uuid.vo';
import { BaseRepository } from '@/shared/infrastructure/repositories/base.repository';

@Injectable()
export class VenueRepositoryPrisma extends BaseRepository<VenueAggregate> implements VenueRepository {
  constructor(
    private readonly prisma: CatalogPrismaService,
    eventPublisher: EventPublisher,
  ) {
    super(eventPublisher);
  }

  async save(venue: VenueAggregate): Promise<void> {
    await this.saveAndPublishEvents(venue);
  }

  protected async performSave(venue: VenueAggregate): Promise<void> {
    await this.prisma.venue.upsert({
      where: { id: venue.id.value },
      create: {
        id: venue.id.value,
        name: venue.name,
        address: venue.address,
        city: venue.city,
        capacity: venue.capacity,
        country_code: venue.countryCode,
      },
      update: {
        name: venue.name,
        address: venue.address,
        city: venue.city,
        capacity: venue.capacity,
        country_code: venue.countryCode,
      },
    });
  }

  async findById(id: Uuid): Promise<VenueAggregate | null> {
    const venue = await this.prisma.venue.findUnique({
      where: { id: id.value },
    });

    if (!venue) {
      return null;
    }

    return VenueAggregate.fromPersistence(
      Uuid.create(venue.id),
      venue.name,
      venue.address ?? undefined,
      venue.city ?? undefined,
      venue.capacity ?? undefined,
      venue.country_code ?? undefined,
    );
  }

  async findMany(criteria: VenueSearchCriteria = {}): Promise<VenueAggregate[]> {
    const where: any = {};

    if (criteria.name) {
      where.name = {
        contains: criteria.name,
        mode: 'insensitive',
      };
    }

    if (criteria.city) {
      where.city = {
        contains: criteria.city,
        mode: 'insensitive',
      };
    }

    if (criteria.countryCode) {
      where.country_code = {
        equals: criteria.countryCode,
        mode: 'insensitive',
      };
    }

    const venues = await this.prisma.venue.findMany({
      where,
      take: criteria.limit,
      skip: criteria.offset,
      orderBy: { name: 'asc' },
    });

    return venues.map(venue =>
      VenueAggregate.fromPersistence(
        Uuid.create(venue.id),
        venue.name,
        venue.address ?? undefined,
        venue.city ?? undefined,
        venue.capacity ?? undefined,
        venue.country_code ?? undefined,
      ),
    );
  }

  async delete(id: Uuid): Promise<void> {
    await this.prisma.venue.delete({
      where: { id: id.value },
    });
  }
}