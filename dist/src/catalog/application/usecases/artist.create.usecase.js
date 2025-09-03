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
exports.CreateArtistUseCase = void 0;
const common_1 = require("@nestjs/common");
const artist_aggregate_1 = require("../../domain/aggregates/artist.aggregate");
const artist_repo_1 = require("../../domain/repositories/artist.repo");
const uuid_vo_1 = require("../../../shared/value-objects/uuid.vo");
let CreateArtistUseCase = class CreateArtistUseCase {
    artistRepository;
    constructor(artistRepository) {
        this.artistRepository = artistRepository;
    }
    async execute(command) {
        const artistId = uuid_vo_1.Uuid.generate();
        const artist = artist_aggregate_1.ArtistAggregate.create(artistId, command.name);
        await this.artistRepository.save(artist);
        return artistId.value;
    }
};
exports.CreateArtistUseCase = CreateArtistUseCase;
exports.CreateArtistUseCase = CreateArtistUseCase = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(artist_repo_1.ARTIST_REPOSITORY)),
    __metadata("design:paramtypes", [Object])
], CreateArtistUseCase);
//# sourceMappingURL=artist.create.usecase.js.map