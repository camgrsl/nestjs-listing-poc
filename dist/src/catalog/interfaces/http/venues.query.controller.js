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
exports.VenuesQueryController = void 0;
const common_1 = require("@nestjs/common");
const venue_get_usecase_1 = require("../../application/usecases/venue.get.usecase");
const venue_list_usecase_1 = require("../../application/usecases/venue.list.usecase");
const venue_presenter_1 = require("./presenters/venue.presenter");
let VenuesQueryController = class VenuesQueryController {
    getVenueUseCase;
    listVenuesUseCase;
    constructor(getVenueUseCase, listVenuesUseCase) {
        this.getVenueUseCase = getVenueUseCase;
        this.listVenuesUseCase = listVenuesUseCase;
    }
    async getVenue(id) {
        const venue = await this.getVenueUseCase.execute(id);
        return venue_presenter_1.VenuePresenter.fromAggregate(venue);
    }
    async listVenues(name, city, countryCode, limit, offset) {
        const venues = await this.listVenuesUseCase.execute({
            name,
            city,
            countryCode,
            limit: limit ? parseInt(limit, 10) : undefined,
            offset: offset ? parseInt(offset, 10) : undefined,
        });
        return venue_presenter_1.VenuePresenter.fromAggregates(venues);
    }
};
exports.VenuesQueryController = VenuesQueryController;
__decorate([
    (0, common_1.Get)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], VenuesQueryController.prototype, "getVenue", null);
__decorate([
    (0, common_1.Get)(),
    __param(0, (0, common_1.Query)('name')),
    __param(1, (0, common_1.Query)('city')),
    __param(2, (0, common_1.Query)('countryCode')),
    __param(3, (0, common_1.Query)('limit')),
    __param(4, (0, common_1.Query)('offset')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, String, String, String]),
    __metadata("design:returntype", Promise)
], VenuesQueryController.prototype, "listVenues", null);
exports.VenuesQueryController = VenuesQueryController = __decorate([
    (0, common_1.Controller)('venues'),
    __metadata("design:paramtypes", [venue_get_usecase_1.GetVenueUseCase,
        venue_list_usecase_1.ListVenuesUseCase])
], VenuesQueryController);
//# sourceMappingURL=venues.query.controller.js.map