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
exports.EventCommandController = void 0;
const common_1 = require("@nestjs/common");
const event_create_usecase_1 = require("../../application/usecases/event.create.usecase");
const create_event_request_1 = require("./requests/create-event.request");
let EventCommandController = class EventCommandController {
    createEventUseCase;
    constructor(createEventUseCase) {
        this.createEventUseCase = createEventUseCase;
    }
    async createEvent(request) {
        const eventId = await this.createEventUseCase.execute({
            title: request.title,
            startsAt: request.startsAt ? new Date(request.startsAt) : undefined,
            venueId: request.venueId,
            artistIds: request.artistIds,
        });
        return { id: eventId };
    }
};
exports.EventCommandController = EventCommandController;
__decorate([
    (0, common_1.Post)(),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_event_request_1.CreateEventRequest]),
    __metadata("design:returntype", Promise)
], EventCommandController.prototype, "createEvent", null);
exports.EventCommandController = EventCommandController = __decorate([
    (0, common_1.Controller)('events'),
    __metadata("design:paramtypes", [event_create_usecase_1.CreateEventUseCase])
], EventCommandController);
//# sourceMappingURL=event.command.controller.js.map