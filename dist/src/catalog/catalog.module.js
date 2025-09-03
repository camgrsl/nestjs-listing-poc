"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CatalogModule = void 0;
const common_1 = require("@nestjs/common");
const cqrs_1 = require("@nestjs/cqrs");
const event_repo_1 = require("./domain/repositories/event.repo");
const artist_repo_1 = require("./domain/repositories/artist.repo");
const venue_repo_1 = require("./domain/repositories/venue.repo");
const prisma_service_1 = require("./infrastructure/prisma/prisma.service");
const event_repo_prisma_1 = require("./infrastructure/prisma/event.repo.prisma");
const artist_repo_prisma_1 = require("./infrastructure/prisma/artist.repo.prisma");
const venue_repo_prisma_1 = require("./infrastructure/prisma/venue.repo.prisma");
const event_create_usecase_1 = require("./application/usecases/event.create.usecase");
const event_get_usecase_1 = require("./application/usecases/event.get.usecase");
const event_get_by_slug_usecase_1 = require("./application/usecases/event.get-by-slug.usecase");
const event_list_usecase_1 = require("./application/usecases/event.list.usecase");
const artist_create_usecase_1 = require("./application/usecases/artist.create.usecase");
const artist_get_usecase_1 = require("./application/usecases/artist.get.usecase");
const artist_list_usecase_1 = require("./application/usecases/artist.list.usecase");
const venue_create_usecase_1 = require("./application/usecases/venue.create.usecase");
const venue_get_usecase_1 = require("./application/usecases/venue.get.usecase");
const venue_list_usecase_1 = require("./application/usecases/venue.list.usecase");
const event_command_controller_1 = require("./interfaces/http/event.command.controller");
const events_query_controller_1 = require("./interfaces/http/events.query.controller");
const artist_command_controller_1 = require("./interfaces/http/artist.command.controller");
const artists_query_controller_1 = require("./interfaces/http/artists.query.controller");
const venue_command_controller_1 = require("./interfaces/http/venue.command.controller");
const venues_query_controller_1 = require("./interfaces/http/venues.query.controller");
const catalog_client_1 = require("./interfaces/client/catalog.client");
let CatalogModule = class CatalogModule {
};
exports.CatalogModule = CatalogModule;
exports.CatalogModule = CatalogModule = __decorate([
    (0, common_1.Module)({
        imports: [cqrs_1.CqrsModule],
        providers: [
            prisma_service_1.CatalogPrismaService,
            { provide: event_repo_1.EVENT_REPOSITORY, useClass: event_repo_prisma_1.EventRepositoryPrisma },
            { provide: artist_repo_1.ARTIST_REPOSITORY, useClass: artist_repo_prisma_1.ArtistRepositoryPrisma },
            { provide: venue_repo_1.VENUE_REPOSITORY, useClass: venue_repo_prisma_1.VenueRepositoryPrisma },
            event_create_usecase_1.CreateEventUseCase,
            event_get_usecase_1.GetEventUseCase,
            event_get_by_slug_usecase_1.GetEventBySlugUseCase,
            event_list_usecase_1.ListEventsUseCase,
            artist_create_usecase_1.CreateArtistUseCase,
            artist_get_usecase_1.GetArtistUseCase,
            artist_list_usecase_1.ListArtistsUseCase,
            venue_create_usecase_1.CreateVenueUseCase,
            venue_get_usecase_1.GetVenueUseCase,
            venue_list_usecase_1.ListVenuesUseCase,
            catalog_client_1.CatalogClient,
        ],
        controllers: [
            event_command_controller_1.EventCommandController,
            events_query_controller_1.EventsQueryController,
            artist_command_controller_1.ArtistCommandController,
            artists_query_controller_1.ArtistsQueryController,
            venue_command_controller_1.VenueCommandController,
            venues_query_controller_1.VenuesQueryController,
        ],
        exports: [
            catalog_client_1.CatalogClient,
        ],
    })
], CatalogModule);
//# sourceMappingURL=catalog.module.js.map