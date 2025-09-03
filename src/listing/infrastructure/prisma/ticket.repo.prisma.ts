import { Injectable } from '@nestjs/common';
import { EventPublisher } from '@nestjs/cqrs';
import { TicketRepository, TicketSearchCriteria } from '@/listing/domain/repositories/ticket.repo';
import { TicketAggregate } from '@/listing/domain/aggregates/ticket.aggregate';
import { Uuid } from '@/shared/value-objects/uuid.vo';
import { Price } from '@/shared/value-objects/price.vo';
import { TicketStatus } from '@/listing/domain/value-objects/ticket-status.vo';
import { BaseRepository } from '@/shared/infrastructure/repositories/base.repository';
import { CatalogPrismaService } from '@/catalog/infrastructure/prisma/prisma.service';

@Injectable()
export class TicketRepositoryPrisma extends BaseRepository<TicketAggregate> implements TicketRepository {
  constructor(
    private readonly prisma: CatalogPrismaService,
    eventPublisher: EventPublisher,
  ) {
    super(eventPublisher);
  }

  async save(ticket: TicketAggregate): Promise<void> {
    await this.saveAndPublishEvents(ticket);
  }

  protected async performSave(ticket: TicketAggregate): Promise<void> {
    await this.prisma.ticket.upsert({
      where: { id: ticket.getId().value },
      create: {
        id: ticket.getId().value,
        event_id: ticket.getEventId().value,
        type: ticket.getType(),
        face_value: ticket.getFaceValue().amount,
        listing_price: ticket.getListingPrice().amount,
        currency: ticket.getCurrency(),
        status: ticket.getStatus().value,
        seller_id: ticket.getSellerId().value,
        buyer_id: ticket.getBuyerId()?.value,
      },
      update: {
        type: ticket.getType(),
        face_value: ticket.getFaceValue().amount,
        listing_price: ticket.getListingPrice().amount,
        currency: ticket.getCurrency(),
        status: ticket.getStatus().value,
        seller_id: ticket.getSellerId().value,
        buyer_id: ticket.getBuyerId()?.value,
      },
    });
  }

  async findById(id: Uuid): Promise<TicketAggregate | null> {
    const ticket = await this.prisma.ticket.findUnique({
      where: { id: id.value },
    });

    if (!ticket) {
      return null;
    }

    return TicketAggregate.fromPersistence(
      Uuid.create(ticket.id),
      Uuid.create(ticket.event_id),
      ticket.type,
      Price.create(Number(ticket.face_value), ticket.currency),
      Price.create(Number(ticket.listing_price), ticket.currency),
      ticket.currency,
      Uuid.create(ticket.seller_id),
      TicketStatus.create(ticket.status),
      ticket.buyer_id ? Uuid.create(ticket.buyer_id) : undefined,
    );
  }

  async findByEventId(eventId: Uuid): Promise<TicketAggregate[]> {
    const tickets = await this.prisma.ticket.findMany({
      where: { event_id: eventId.value },
      orderBy: { created_at: 'desc' },
    });

    return tickets.map(ticket => 
      TicketAggregate.fromPersistence(
        Uuid.create(ticket.id),
        Uuid.create(ticket.event_id),
        ticket.type,
        Price.create(Number(ticket.face_value), ticket.currency),
        Price.create(Number(ticket.listing_price), ticket.currency),
        ticket.currency,
        Uuid.create(ticket.seller_id),
        TicketStatus.create(ticket.status),
        ticket.buyer_id ? Uuid.create(ticket.buyer_id) : undefined,
      )
    );
  }

  async findByType(type: string): Promise<TicketAggregate[]> {
    const tickets = await this.prisma.ticket.findMany({
      where: { type },
      orderBy: { created_at: 'desc' },
    });

    return tickets.map(ticket => 
      TicketAggregate.fromPersistence(
        Uuid.create(ticket.id),
        Uuid.create(ticket.event_id),
        ticket.type,
        Price.create(Number(ticket.face_value), ticket.currency),
        Price.create(Number(ticket.listing_price), ticket.currency),
        ticket.currency,
        Uuid.create(ticket.seller_id),
        TicketStatus.create(ticket.status),
        ticket.buyer_id ? Uuid.create(ticket.buyer_id) : undefined,
      )
    );
  }

  async findByPriceRange(minPrice: number, maxPrice: number, currency: string): Promise<TicketAggregate[]> {
    const tickets = await this.prisma.ticket.findMany({
      where: {
        currency,
        listing_price: {
          gte: minPrice,
          lte: maxPrice,
        },
      },
      orderBy: { listing_price: 'asc' },
    });

    return tickets.map(ticket => 
      TicketAggregate.fromPersistence(
        Uuid.create(ticket.id),
        Uuid.create(ticket.event_id),
        ticket.type,
        Price.create(Number(ticket.face_value), ticket.currency),
        Price.create(Number(ticket.listing_price), ticket.currency),
        ticket.currency,
        Uuid.create(ticket.seller_id),
        TicketStatus.create(ticket.status),
        ticket.buyer_id ? Uuid.create(ticket.buyer_id) : undefined,
      )
    );
  }

  async findMany(criteria?: TicketSearchCriteria): Promise<TicketAggregate[]> {
    const where: any = {};
    
    if (criteria?.eventId) {
      where.event_id = criteria.eventId.value;
    }
    
    if (criteria?.type) {
      where.type = criteria.type;
    }
    
    if (criteria?.status) {
      where.status = criteria.status.value;
    }
    
    if (criteria?.sellerId) {
      where.seller_id = criteria.sellerId.value;
    }
    
    if (criteria?.buyerId) {
      where.buyer_id = criteria.buyerId.value;
    }
    
    if (criteria?.minPrice !== undefined || criteria?.maxPrice !== undefined) {
      where.listing_price = {};
      if (criteria.minPrice !== undefined) {
        where.listing_price.gte = criteria.minPrice;
      }
      if (criteria.maxPrice !== undefined) {
        where.listing_price.lte = criteria.maxPrice;
      }
    }

    const tickets = await this.prisma.ticket.findMany({
      where,
      orderBy: { created_at: 'desc' },
      take: criteria?.limit,
    });

    let results = tickets.map(ticket => 
      TicketAggregate.fromPersistence(
        Uuid.create(ticket.id),
        Uuid.create(ticket.event_id),
        ticket.type,
        Price.create(Number(ticket.face_value), ticket.currency),
        Price.create(Number(ticket.listing_price), ticket.currency),
        ticket.currency,
        Uuid.create(ticket.seller_id),
        TicketStatus.create(ticket.status),
        ticket.buyer_id ? Uuid.create(ticket.buyer_id) : undefined,
      )
    );

    // Apply business logic filters
    if (criteria?.onlyReasonablyPriced) {
      results = results.filter(ticket => ticket.isReasonablyPriced());
    }

    return results;
  }

  async delete(id: Uuid): Promise<void> {
    await this.prisma.ticket.delete({
      where: { id: id.value },
    });
  }

  async exists(id: Uuid): Promise<boolean> {
    const count = await this.prisma.ticket.count({
      where: { id: id.value },
    });
    return count > 0;
  }
}
