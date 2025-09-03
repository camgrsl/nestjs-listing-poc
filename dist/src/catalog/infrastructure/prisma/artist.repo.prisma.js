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
exports.ArtistRepositoryPrisma = void 0;
const common_1 = require("@nestjs/common");
const cqrs_1 = require("@nestjs/cqrs");
const artist_aggregate_1 = require("../../domain/aggregates/artist.aggregate");
const prisma_service_1 = require("./prisma.service");
const uuid_vo_1 = require("../../../shared/value-objects/uuid.vo");
const base_repository_1 = require("../../../shared/infrastructure/repositories/base.repository");
let ArtistRepositoryPrisma = class ArtistRepositoryPrisma extends base_repository_1.BaseRepository {
    prisma;
    constructor(prisma, eventPublisher) {
        super(eventPublisher);
        this.prisma = prisma;
    }
    async save(artist) {
        await this.saveAndPublishEvents(artist);
    }
    async performSave(artist) {
        await this.prisma.artist.upsert({
            where: { id: artist.id.value },
            create: {
                id: artist.id.value,
                name: artist.name,
            },
            update: {
                name: artist.name,
            },
        });
    }
    async findById(id) {
        const artist = await this.prisma.artist.findUnique({
            where: { id: id.value },
        });
        if (!artist) {
            return null;
        }
        return artist_aggregate_1.ArtistAggregate.fromPersistence(uuid_vo_1.Uuid.create(artist.id), artist.name);
    }
    async findMany(criteria = {}) {
        const where = {};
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
        return artists.map(artist => artist_aggregate_1.ArtistAggregate.fromPersistence(uuid_vo_1.Uuid.create(artist.id), artist.name));
    }
    async delete(id) {
        await this.prisma.artist.delete({
            where: { id: id.value },
        });
    }
};
exports.ArtistRepositoryPrisma = ArtistRepositoryPrisma;
exports.ArtistRepositoryPrisma = ArtistRepositoryPrisma = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.CatalogPrismaService,
        cqrs_1.EventPublisher])
], ArtistRepositoryPrisma);
//# sourceMappingURL=artist.repo.prisma.js.map