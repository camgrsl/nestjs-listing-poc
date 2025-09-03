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
exports.ArtistsQueryController = void 0;
const common_1 = require("@nestjs/common");
const artist_get_usecase_1 = require("../../application/usecases/artist.get.usecase");
const artist_list_usecase_1 = require("../../application/usecases/artist.list.usecase");
const artist_presenter_1 = require("./presenters/artist.presenter");
let ArtistsQueryController = class ArtistsQueryController {
    getArtistUseCase;
    listArtistsUseCase;
    constructor(getArtistUseCase, listArtistsUseCase) {
        this.getArtistUseCase = getArtistUseCase;
        this.listArtistsUseCase = listArtistsUseCase;
    }
    async getArtist(id) {
        const artist = await this.getArtistUseCase.execute(id);
        return artist_presenter_1.ArtistPresenter.fromAggregate(artist);
    }
    async listArtists(name, limit, offset) {
        const artists = await this.listArtistsUseCase.execute({
            name,
            limit: limit ? parseInt(limit, 10) : undefined,
            offset: offset ? parseInt(offset, 10) : undefined,
        });
        return artist_presenter_1.ArtistPresenter.fromAggregates(artists);
    }
};
exports.ArtistsQueryController = ArtistsQueryController;
__decorate([
    (0, common_1.Get)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], ArtistsQueryController.prototype, "getArtist", null);
__decorate([
    (0, common_1.Get)(),
    __param(0, (0, common_1.Query)('name')),
    __param(1, (0, common_1.Query)('limit')),
    __param(2, (0, common_1.Query)('offset')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, String]),
    __metadata("design:returntype", Promise)
], ArtistsQueryController.prototype, "listArtists", null);
exports.ArtistsQueryController = ArtistsQueryController = __decorate([
    (0, common_1.Controller)('artists'),
    __metadata("design:paramtypes", [artist_get_usecase_1.GetArtistUseCase,
        artist_list_usecase_1.ListArtistsUseCase])
], ArtistsQueryController);
//# sourceMappingURL=artists.query.controller.js.map