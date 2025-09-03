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
exports.EventsQueryController = void 0;
const common_1 = require("@nestjs/common");
const event_get_usecase_1 = require("../../application/usecases/event.get.usecase");
const event_get_by_slug_usecase_1 = require("../../application/usecases/event.get-by-slug.usecase");
const event_list_usecase_1 = require("../../application/usecases/event.list.usecase");
const event_presenter_1 = require("./presenters/event.presenter");
let EventsQueryController = class EventsQueryController {
    getEventUseCase;
    getEventBySlugUseCase;
    listEventsUseCase;
    constructor(getEventUseCase, getEventBySlugUseCase, listEventsUseCase) {
        this.getEventUseCase = getEventUseCase;
        this.getEventBySlugUseCase = getEventBySlugUseCase;
        this.listEventsUseCase = listEventsUseCase;
    }
    async getEventBySlug(slug) {
        const event = await this.getEventBySlugUseCase.execute(slug);
        return event_presenter_1.EventPresenter.fromAggregate(event);
    }
    async getEvent(id) {
        const event = await this.getEventUseCase.execute(id);
        return event_presenter_1.EventPresenter.fromAggregate(event);
    }
    async listEvents(venueId, artistId, startDate, endDate, limit, offset) {
        const events = await this.listEventsUseCase.execute({
            venueId,
            artistId,
            startDate: startDate ? new Date(startDate) : undefined,
            endDate: endDate ? new Date(endDate) : undefined,
            limit: limit ? parseInt(limit, 10) : undefined,
            offset: offset ? parseInt(offset, 10) : undefined,
        });
        return event_presenter_1.EventPresenter.fromAggregates(events);
    }
};
exports.EventsQueryController = EventsQueryController;
__decorate([
    (0, common_1.Get)('slug/:slug'),
    __param(0, (0, common_1.Param)('slug')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], EventsQueryController.prototype, "getEventBySlug", null);
__decorate([
    (0, common_1.Get)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], EventsQueryController.prototype, "getEvent", null);
__decorate([
    (0, common_1.Get)(),
    __param(0, (0, common_1.Query)('venueId')),
    __param(1, (0, common_1.Query)('artistId')),
    __param(2, (0, common_1.Query)('startDate')),
    __param(3, (0, common_1.Query)('endDate')),
    __param(4, (0, common_1.Query)('limit')),
    __param(5, (0, common_1.Query)('offset')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, String, String, String, String]),
    __metadata("design:returntype", Promise)
], EventsQueryController.prototype, "listEvents", null);
exports.EventsQueryController = EventsQueryController = __decorate([
    (0, common_1.Controller)('events'),
    __metadata("design:paramtypes", [event_get_usecase_1.GetEventUseCase,
        event_get_by_slug_usecase_1.GetEventBySlugUseCase,
        event_list_usecase_1.ListEventsUseCase])
], EventsQueryController);
//# sourceMappingURL=events.query.controller.js.map