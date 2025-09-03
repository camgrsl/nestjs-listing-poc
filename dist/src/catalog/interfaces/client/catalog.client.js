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
exports.CatalogClient = void 0;
const common_1 = require("@nestjs/common");
const event_get_usecase_1 = require("../../application/usecases/event.get.usecase");
const event_get_by_slug_usecase_1 = require("../../application/usecases/event.get-by-slug.usecase");
const artist_get_usecase_1 = require("../../application/usecases/artist.get.usecase");
const venue_get_usecase_1 = require("../../application/usecases/venue.get.usecase");
const dto_1 = require("./dto");
let CatalogClient = class CatalogClient {
    getEventUseCase;
    getEventBySlugUseCase;
    getArtistUseCase;
    getVenueUseCase;
    constructor(getEventUseCase, getEventBySlugUseCase, getArtistUseCase, getVenueUseCase) {
        this.getEventUseCase = getEventUseCase;
        this.getEventBySlugUseCase = getEventBySlugUseCase;
        this.getArtistUseCase = getArtistUseCase;
        this.getVenueUseCase = getVenueUseCase;
    }
    async getEventById(eventId) {
        try {
            const event = await this.getEventUseCase.execute(eventId);
            return event ? this.mapEventToDto(event) : null;
        }
        catch (error) {
            if (error.message?.includes('not found')) {
                return null;
            }
            throw error;
        }
    }
    async getEventBySlug(eventSlug) {
        try {
            const event = await this.getEventBySlugUseCase.execute(eventSlug);
            return event ? this.mapEventToDto(event) : null;
        }
        catch (error) {
            if (error.message?.includes('not found')) {
                return null;
            }
            throw error;
        }
    }
    async getArtistById(artistId) {
        try {
            const artist = await this.getArtistUseCase.execute(artistId);
            return artist ? this.mapArtistToDto(artist) : null;
        }
        catch (error) {
            if (error.message?.includes('not found')) {
                return null;
            }
            throw error;
        }
    }
    async getVenueById(venueId) {
        try {
            const venue = await this.getVenueUseCase.execute(venueId);
            return venue ? this.mapVenueToDto(venue) : null;
        }
        catch (error) {
            if (error.message?.includes('not found')) {
                return null;
            }
            throw error;
        }
    }
    mapEventToDto(event) {
        return new dto_1.EventClientDto(event.id.value, event.title, event.slug, event.startsAt, event.venueId?.value, event.artistIds.map(id => id.value));
    }
    mapArtistToDto(artist) {
        return new dto_1.ArtistClientDto(artist.id.value, artist.name);
    }
    mapVenueToDto(venue) {
        return new dto_1.VenueClientDto(venue.id.value, venue.name, venue.address, venue.city, venue.capacity, venue.countryCode);
    }
};
exports.CatalogClient = CatalogClient;
exports.CatalogClient = CatalogClient = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [event_get_usecase_1.GetEventUseCase,
        event_get_by_slug_usecase_1.GetEventBySlugUseCase,
        artist_get_usecase_1.GetArtistUseCase,
        venue_get_usecase_1.GetVenueUseCase])
], CatalogClient);
//# sourceMappingURL=catalog.client.js.map