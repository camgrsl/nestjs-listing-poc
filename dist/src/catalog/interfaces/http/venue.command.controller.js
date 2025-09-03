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
exports.VenueCommandController = void 0;
const common_1 = require("@nestjs/common");
const venue_create_usecase_1 = require("../../application/usecases/venue.create.usecase");
const create_venue_request_1 = require("./requests/create-venue.request");
let VenueCommandController = class VenueCommandController {
    createVenueUseCase;
    constructor(createVenueUseCase) {
        this.createVenueUseCase = createVenueUseCase;
    }
    async createVenue(request) {
        const venueId = await this.createVenueUseCase.execute({
            name: request.name,
            address: request.address,
            city: request.city,
            capacity: request.capacity,
            countryCode: request.countryCode,
        });
        return { id: venueId };
    }
};
exports.VenueCommandController = VenueCommandController;
__decorate([
    (0, common_1.Post)(),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_venue_request_1.CreateVenueRequest]),
    __metadata("design:returntype", Promise)
], VenueCommandController.prototype, "createVenue", null);
exports.VenueCommandController = VenueCommandController = __decorate([
    (0, common_1.Controller)('venues'),
    __metadata("design:paramtypes", [venue_create_usecase_1.CreateVenueUseCase])
], VenueCommandController);
//# sourceMappingURL=venue.command.controller.js.map