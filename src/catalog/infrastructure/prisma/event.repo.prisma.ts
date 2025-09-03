import { Injectable } from '@nestjs/common';
import { EventPublisher } from '@nestjs/cqrs';
import { EventRepository, EventSearchCriteria } from '@/catalog/domain/repositories/event.repo';
import { EventAggregate } from '@/catalog/domain/aggregates/event.aggregate';
import { CatalogPrismaService } from './prisma.service';
import { Uuid } from '@/shared/value-objects/uuid.vo';
import { BaseRepository } from '@/shared/infrastructure/repositories/base.repository';

@Injectable()
export class EventRepositoryPrisma extends BaseRepository<EventAggregate> implements EventRepository {
  constructor(
    private readonly prisma: CatalogPrismaService,
    eventPublisher: EventPublisher,
  ) {
    super(eventPublisher);
  }

  async save(event: EventAggregate): Promise<void> {
    await this.saveAndPublishEvents(event);
  }

  protected async performSave(event: EventAggregate): Promise<void> {
    await this.prisma.$transaction(async (tx) => {
      // Upsert the event
      await tx.event.upsert({
        where: { id: event.getId().value },
        create: {
          id: event.getId().value,
          title: event.getTitle(),
          slug: event.getSlug(),
          starts_at: event.getStartsAt(),
          ...(event.getVenueId() ? { venue_id: event.getVenueId()!.value } : {}),
        },
        update: {
          title: event.getTitle(),
          slug: event.getSlug(),
          starts_at: event.getStartsAt(),
          ...(event.getVenueId() ? { venue_id: event.getVenueId()!.value } : { venue_id: null }),
        },
      });

      // Delete existing artist-event relationships
      await tx.artistEvent.deleteMany({
        where: { event_id: event.getId().value },
      });

      // Create new artist-event relationships
      if (event.getArtistIds().length > 0) {
        await tx.artistEvent.createMany({
          data: event.getArtistIds().map((artistId, index) => ({
            artist_id: artistId.value,
            event_id: event.getId().value,
            role: index === 0 ? 'headliner' : 'support', // First artist is headliner
          })),
        });
      }
    });
  }

  async findById(id: Uuid): Promise<EventAggregate | null> {
    const event = await this.prisma.event.findUnique({
      where: { id: id.value },
      include: {
        artists: {
          orderBy: { created_at: 'asc' }, // Maintain order (headliner first)
        },
      },
    });

    if (!event) {
      return null;
    }

    const artistIds = event.artists.map(artistEvent => Uuid.create(artistEvent.artist_id));

    return EventAggregate.fromPersistence(
      Uuid.create(event.id),
      event.title,
      event.slug,
      event.starts_at ?? undefined,
      event.venue_id ? Uuid.create(event.venue_id) : undefined,
      artistIds,
    );
  }

  async findBySlug(slug: string): Promise<EventAggregate | null> {
    const event = await this.prisma.event.findUnique({
      where: { slug },
      include: {
        artists: {
          orderBy: { created_at: 'asc' }, // Maintain order (headliner first)
        },
      },
    });

    if (!event) {
      return null;
    }

    const artistIds = event.artists.map(artistEvent => Uuid.create(artistEvent.artist_id));

    return EventAggregate.fromPersistence(
      Uuid.create(event.id),
      event.title,
      event.slug,
      event.starts_at ?? undefined,
      event.venue_id ? Uuid.create(event.venue_id) : undefined,
      artistIds,
    );
  }

  async findMany(criteria: EventSearchCriteria = {}): Promise<EventAggregate[]> {
    const where: any = {};

    if (criteria.venueId) {
      where.venue_id = criteria.venueId.value;
    }

    if (criteria.artistId) {
      where.artists = {
        some: {
          artist_id: criteria.artistId.value,
        },
      };
    }

    if (criteria.startDate || criteria.endDate) {
      where.starts_at = {};
      if (criteria.startDate) {
        where.starts_at.gte = criteria.startDate;
      }
      if (criteria.endDate) {
        where.starts_at.lte = criteria.endDate;
      }
    }

    const events = await this.prisma.event.findMany({
      where,
      take: criteria.limit,
      skip: criteria.offset,
      orderBy: { starts_at: 'asc' },
      include: {
        artists: {
          orderBy: { created_at: 'asc' }, // Maintain order (headliner first)
        },
      },
    });

    return events.map(event => {
      const artistIds = event.artists.map(artistEvent => Uuid.create(artistEvent.artist_id));
      
      return EventAggregate.fromPersistence(
        Uuid.create(event.id),
        event.title,
        event.slug,
        event.starts_at ?? undefined,
        event.venue_id ? Uuid.create(event.venue_id) : undefined,
        artistIds,
      );
    });
  }

  async delete(id: Uuid): Promise<void> {
    await this.prisma.event.delete({
      where: { id: id.value },
    });
  }
}