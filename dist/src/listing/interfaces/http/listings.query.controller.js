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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ListingQueryController = void 0;
const common_1 = require("@nestjs/common");
const listing_repo_1 = require("../../domain/repositories/listing.repo");
const uuid_vo_1 = require("../../../shared/value-objects/uuid.vo");
const listing_presenter_1 = require("./presenters/listing.presenter");
const listing_lock_port_1 = require("../../application/ports/listing-lock.port");
let ListingQueryController = class ListingQueryController {
    listings;
    lockPort;
    constructor(listings, lockPort) {
        this.listings = listings;
        this.lockPort = lockPort;
    }
    async listByEvent(eventId, sort, offset, limit) {
        const parsedOffset = offset ? parseInt(offset, 10) : 0;
        const parsedLimit = limit ? Math.min(parseInt(limit, 10), 100) : 20;
        const eventUuid = uuid_vo_1.Uuid.create(eventId);
        const [aggregates, total] = await Promise.all([
            this.listings.findByEventId(eventUuid, {
                sort: sort ?? 'price_asc',
                offset: parsedOffset,
                limit: parsedLimit,
            }),
            this.listings.countByEventId(eventUuid),
        ]);
        const statuses = await Promise.all(aggregates.map(async (agg) => (await this.lockPort.isLocked(agg.id)) ? 'locked' : 'free'));
        const items = listing_presenter_1.ListingPresenter.fromAggregates(aggregates, statuses);
        const nextOffset = parsedOffset + parsedLimit < total ? parsedOffset + parsedLimit : null;
        const prevOffset = parsedOffset - parsedLimit >= 0 ? parsedOffset - parsedLimit : (parsedOffset > 0 ? 0 : null);
        return { items, total, limit: parsedLimit, offset: parsedOffset, nextOffset, prevOffset };
    }
};
exports.ListingQueryController = ListingQueryController;
__decorate([
    (0, common_1.Get)(),
    __param(0, (0, common_1.Param)('eventId')),
    __param(1, (0, common_1.Query)('sort')),
    __param(2, (0, common_1.Query)('offset')),
    __param(3, (0, common_1.Query)('limit')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, String, String]),
    __metadata("design:returntype", Promise)
], ListingQueryController.prototype, "listByEvent", null);
exports.ListingQueryController = ListingQueryController = __decorate([
    (0, common_1.Controller)('events/:eventId/listings'),
    __param(0, (0, common_1.Inject)(listing_repo_1.LISTING_REPOSITORY)),
    __param(1, (0, common_1.Inject)(listing_lock_port_1.LISTING_LOCK_PORT)),
    __metadata("design:paramtypes", [Object, Object])
], ListingQueryController);
//# sourceMappingURL=listings.query.controller.js.map