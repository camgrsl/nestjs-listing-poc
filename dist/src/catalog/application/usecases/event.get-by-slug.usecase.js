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
exports.GetEventBySlugUseCase = void 0;
const common_1 = require("@nestjs/common");
const event_repo_1 = require("../../domain/repositories/event.repo");
let GetEventBySlugUseCase = class GetEventBySlugUseCase {
    eventRepository;
    constructor(eventRepository) {
        this.eventRepository = eventRepository;
    }
    async execute(slug) {
        if (!slug?.trim()) {
            throw new Error('Event slug is required');
        }
        const event = await this.eventRepository.findBySlug(slug.trim());
        if (!event) {
            throw new common_1.NotFoundException(`Event with slug "${slug}" not found`);
        }
        return event;
    }
};
exports.GetEventBySlugUseCase = GetEventBySlugUseCase;
exports.GetEventBySlugUseCase = GetEventBySlugUseCase = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(event_repo_1.EVENT_REPOSITORY)),
    __metadata("design:paramtypes", [Object])
], GetEventBySlugUseCase);
//# sourceMappingURL=event.get-by-slug.usecase.js.map