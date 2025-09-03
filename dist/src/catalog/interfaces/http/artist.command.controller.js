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
exports.ArtistCommandController = void 0;
const common_1 = require("@nestjs/common");
const artist_create_usecase_1 = require("../../application/usecases/artist.create.usecase");
const create_artist_request_1 = require("./requests/create-artist.request");
let ArtistCommandController = class ArtistCommandController {
    createArtistUseCase;
    constructor(createArtistUseCase) {
        this.createArtistUseCase = createArtistUseCase;
    }
    async createArtist(request) {
        const artistId = await this.createArtistUseCase.execute({
            name: request.name,
        });
        return { id: artistId };
    }
};
exports.ArtistCommandController = ArtistCommandController;
__decorate([
    (0, common_1.Post)(),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_artist_request_1.CreateArtistRequest]),
    __metadata("design:returntype", Promise)
], ArtistCommandController.prototype, "createArtist", null);
exports.ArtistCommandController = ArtistCommandController = __decorate([
    (0, common_1.Controller)('artists'),
    __metadata("design:paramtypes", [artist_create_usecase_1.CreateArtistUseCase])
], ArtistCommandController);
//# sourceMappingURL=artist.command.controller.js.map