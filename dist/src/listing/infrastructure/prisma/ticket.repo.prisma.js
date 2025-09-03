"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.TicketRepositoryPrisma = void 0;
const common_1 = require("@nestjs/common");
const cqrs_1 = require("@nestjs/cqrs");
const ticket_aggregate_1 = require("../../domain/aggregates/ticket.aggregate");
const uuid_vo_1 = require("../../../shared/value-objects/uuid.vo");
const price_vo_1 = require("../../../shared/value-objects/price.vo");
const ticket_status_vo_1 = require("../../domain/value-objects/ticket-status.vo");
const base_repository_1 = require("../../../shared/infrastructure/repositories/base.repository");
const prisma_service_1 = require("../../../catalog/infrastructure/prisma/prisma.service");
let TicketRepositoryPrisma = class TicketRepositoryPrisma extends base_repository_1.BaseRepository {
    prisma;
    constructor(prisma, eventPublisher) {
        super(eventPublisher);
        this.prisma = prisma;
    }
    async save(ticket) {
        await this.saveAndPublishEvents(ticket);
    }
    async performSave(ticket) {
        await this.prisma.ticket.upsert({
            where: { id: ticket.id.value },
            create: {
                id: ticket.id.value,
                event_id: ticket.eventId.value,
                type: ticket.type,
                face_value: ticket.faceValue.amount,
                listing_price: ticket.listingPrice.amount,
                currency: ticket.currency,
                status: ticket.status.value,
                seller_id: ticket.sellerId.value,
                buyer_id: ticket.buyerId?.value,
            },
            update: {
                type: ticket.type,
                face_value: ticket.faceValue.amount,
                listing_price: ticket.listingPrice.amount,
                currency: ticket.currency,
                status: ticket.status.value,
                seller_id: ticket.sellerId.value,
                buyer_id: ticket.buyerId?.value,
            },
        });
    }
    async findById(id) {
        const ticket = await this.prisma.ticket.findUnique({
            where: { id: id.value },
        });
        if (!ticket) {
            return null;
        }
        return ticket_aggregate_1.TicketAggregate.fromPersistence(uuid_vo_1.Uuid.create(ticket.id), uuid_vo_1.Uuid.create(ticket.event_id), ticket.type, price_vo_1.Price.create(Number(ticket.face_value), ticket.currency), price_vo_1.Price.create(Number(ticket.listing_price), ticket.currency), ticket.currency, uuid_vo_1.Uuid.create(ticket.seller_id), ticket_status_vo_1.TicketStatus.create(ticket.status), ticket.buyer_id ? uuid_vo_1.Uuid.create(ticket.buyer_id) : undefined);
    }
    async findByEventId(eventId) {
        const tickets = await this.prisma.ticket.findMany({
            where: { event_id: eventId.value },
            orderBy: { created_at: 'desc' },
        });
        return tickets.map(ticket => ticket_aggregate_1.TicketAggregate.fromPersistence(uuid_vo_1.Uuid.create(ticket.id), uuid_vo_1.Uuid.create(ticket.event_id), ticket.type, price_vo_1.Price.create(Number(ticket.face_value), ticket.currency), price_vo_1.Price.create(Number(ticket.listing_price), ticket.currency), ticket.currency, uuid_vo_1.Uuid.create(ticket.seller_id), ticket_status_vo_1.TicketStatus.create(ticket.status), ticket.buyer_id ? uuid_vo_1.Uuid.create(ticket.buyer_id) : undefined));
    }
    async findByType(type) {
        const tickets = await this.prisma.ticket.findMany({
            where: { type },
            orderBy: { created_at: 'desc' },
        });
        return tickets.map(ticket => ticket_aggregate_1.TicketAggregate.fromPersistence(uuid_vo_1.Uuid.create(ticket.id), uuid_vo_1.Uuid.create(ticket.event_id), ticket.type, price_vo_1.Price.create(Number(ticket.face_value), ticket.currency), price_vo_1.Price.create(Number(ticket.listing_price), ticket.currency), ticket.currency, uuid_vo_1.Uuid.create(ticket.seller_id), ticket_status_vo_1.TicketStatus.create(ticket.status), ticket.buyer_id ? uuid_vo_1.Uuid.create(ticket.buyer_id) : undefined));
    }
    async findByPriceRange(minPrice, maxPrice, currency) {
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
        return tickets.map(ticket => ticket_aggregate_1.TicketAggregate.fromPersistence(uuid_vo_1.Uuid.create(ticket.id), uuid_vo_1.Uuid.create(ticket.event_id), ticket.type, price_vo_1.Price.create(Number(ticket.face_value), ticket.currency), price_vo_1.Price.create(Number(ticket.listing_price), ticket.currency), ticket.currency, uuid_vo_1.Uuid.create(ticket.seller_id), ticket_status_vo_1.TicketStatus.create(ticket.status), ticket.buyer_id ? uuid_vo_1.Uuid.create(ticket.buyer_id) : undefined));
    }
    async findMany(criteria) {
        const where = {};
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
        let results = tickets.map(ticket => ticket_aggregate_1.TicketAggregate.fromPersistence(uuid_vo_1.Uuid.create(ticket.id), uuid_vo_1.Uuid.create(ticket.event_id), ticket.type, price_vo_1.Price.create(Number(ticket.face_value), ticket.currency), price_vo_1.Price.create(Number(ticket.listing_price), ticket.currency), ticket.currency, uuid_vo_1.Uuid.create(ticket.seller_id), ticket_status_vo_1.TicketStatus.create(ticket.status), ticket.buyer_id ? uuid_vo_1.Uuid.create(ticket.buyer_id) : undefined));
        if (criteria?.onlyReasonablyPriced) {
            results = results.filter(ticket => ticket.isReasonablyPriced());
        }
        return results;
    }
    async delete(id) {
        await this.prisma.ticket.delete({
            where: { id: id.value },
        });
    }
    async exists(id) {
        const count = await this.prisma.ticket.count({
            where: { id: id.value },
        });
        return count > 0;
    }
};
exports.TicketRepositoryPrisma = TicketRepositoryPrisma;
exports.TicketRepositoryPrisma = TicketRepositoryPrisma = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.CatalogPrismaService,
        cqrs_1.EventPublisher])
], TicketRepositoryPrisma);
//# sourceMappingURL=ticket.repo.prisma.js.map