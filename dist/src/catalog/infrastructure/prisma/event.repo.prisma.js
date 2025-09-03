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
exports.EventRepositoryPrisma = void 0;
const common_1 = require("@nestjs/common");
const cqrs_1 = require("@nestjs/cqrs");
const event_aggregate_1 = require("../../domain/aggregates/event.aggregate");
const prisma_service_1 = require("./prisma.service");
const uuid_vo_1 = require("../../../shared/value-objects/uuid.vo");
const base_repository_1 = require("../../../shared/infrastructure/repositories/base.repository");
let EventRepositoryPrisma = class EventRepositoryPrisma extends base_repository_1.BaseRepository {
    prisma;
    constructor(prisma, eventPublisher) {
        super(eventPublisher);
        this.prisma = prisma;
    }
    async save(event) {
        await this.saveAndPublishEvents(event);
    }
    async performSave(event) {
        await this.prisma.$transaction(async (tx) => {
            await tx.event.upsert({
                where: { id: event.id.value },
                create: {
                    id: event.id.value,
                    title: event.title,
                    slug: event.slug,
                    starts_at: event.startsAt,
                    venue_id: event.venueId?.value,
                },
                update: {
                    title: event.title,
                    slug: event.slug,
                    starts_at: event.startsAt,
                    venue_id: event.venueId?.value,
                },
            });
            await tx.artistEvent.deleteMany({
                where: { event_id: event.id.value },
            });
            if (event.artistIds.length > 0) {
                await tx.artistEvent.createMany({
                    data: event.artistIds.map((artistId, index) => ({
                        artist_id: artistId.value,
                        event_id: event.id.value,
                        role: index === 0 ? 'headliner' : 'support',
                    })),
                });
            }
        });
    }
    async findById(id) {
        const event = await this.prisma.event.findUnique({
            where: { id: id.value },
            include: {
                artists: {
                    orderBy: { created_at: 'asc' },
                },
            },
        });
        if (!event) {
            return null;
        }
        const artistIds = event.artists.map(artistEvent => uuid_vo_1.Uuid.create(artistEvent.artist_id));
        return event_aggregate_1.EventAggregate.fromPersistence(uuid_vo_1.Uuid.create(event.id), event.title, event.slug, event.starts_at ?? undefined, event.venue_id ? uuid_vo_1.Uuid.create(event.venue_id) : undefined, artistIds);
    }
    async findBySlug(slug) {
        const event = await this.prisma.event.findUnique({
            where: { slug },
            include: {
                artists: {
                    orderBy: { created_at: 'asc' },
                },
            },
        });
        if (!event) {
            return null;
        }
        const artistIds = event.artists.map(artistEvent => uuid_vo_1.Uuid.create(artistEvent.artist_id));
        return event_aggregate_1.EventAggregate.fromPersistence(uuid_vo_1.Uuid.create(event.id), event.title, event.slug, event.starts_at ?? undefined, event.venue_id ? uuid_vo_1.Uuid.create(event.venue_id) : undefined, artistIds);
    }
    async findMany(criteria = {}) {
        const where = {};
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
                    orderBy: { created_at: 'asc' },
                },
            },
        });
        return events.map(event => {
            const artistIds = event.artists.map(artistEvent => uuid_vo_1.Uuid.create(artistEvent.artist_id));
            return event_aggregate_1.EventAggregate.fromPersistence(uuid_vo_1.Uuid.create(event.id), event.title, event.slug, event.starts_at ?? undefined, event.venue_id ? uuid_vo_1.Uuid.create(event.venue_id) : undefined, artistIds);
        });
    }
    async delete(id) {
        await this.prisma.event.delete({
            where: { id: id.value },
        });
    }
};
exports.EventRepositoryPrisma = EventRepositoryPrisma;
exports.EventRepositoryPrisma = EventRepositoryPrisma = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.CatalogPrismaService,
        cqrs_1.EventPublisher])
], EventRepositoryPrisma);
//# sourceMappingURL=event.repo.prisma.js.map