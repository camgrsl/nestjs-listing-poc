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
exports.VenueRepositoryPrisma = void 0;
const common_1 = require("@nestjs/common");
const cqrs_1 = require("@nestjs/cqrs");
const venue_aggregate_1 = require("../../domain/aggregates/venue.aggregate");
const prisma_service_1 = require("./prisma.service");
const uuid_vo_1 = require("../../../shared/value-objects/uuid.vo");
const base_repository_1 = require("../../../shared/infrastructure/repositories/base.repository");
let VenueRepositoryPrisma = class VenueRepositoryPrisma extends base_repository_1.BaseRepository {
    prisma;
    constructor(prisma, eventPublisher) {
        super(eventPublisher);
        this.prisma = prisma;
    }
    async save(venue) {
        await this.saveAndPublishEvents(venue);
    }
    async performSave(venue) {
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
    async findById(id) {
        const venue = await this.prisma.venue.findUnique({
            where: { id: id.value },
        });
        if (!venue) {
            return null;
        }
        return venue_aggregate_1.VenueAggregate.fromPersistence(uuid_vo_1.Uuid.create(venue.id), venue.name, venue.address ?? undefined, venue.city ?? undefined, venue.capacity ?? undefined, venue.country_code ?? undefined);
    }
    async findMany(criteria = {}) {
        const where = {};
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
        return venues.map(venue => venue_aggregate_1.VenueAggregate.fromPersistence(uuid_vo_1.Uuid.create(venue.id), venue.name, venue.address ?? undefined, venue.city ?? undefined, venue.capacity ?? undefined, venue.country_code ?? undefined));
    }
    async delete(id) {
        await this.prisma.venue.delete({
            where: { id: id.value },
        });
    }
};
exports.VenueRepositoryPrisma = VenueRepositoryPrisma;
exports.VenueRepositoryPrisma = VenueRepositoryPrisma = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.CatalogPrismaService,
        cqrs_1.EventPublisher])
], VenueRepositoryPrisma);
//# sourceMappingURL=venue.repo.prisma.js.map