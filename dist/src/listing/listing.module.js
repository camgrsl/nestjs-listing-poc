"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ListingModule = void 0;
const common_1 = require("@nestjs/common");
const cqrs_1 = require("@nestjs/cqrs");
const catalog_module_1 = require("../catalog/catalog.module");
const redis_module_1 = require("../shared/infrastructure/redis/redis.module");
const listings_query_controller_1 = require("./interfaces/http/listings.query.controller");
const listing_reserve_usecase_1 = require("./application/usecases/listing.reserve.usecase");
const ticket_listed_handler_1 = require("./application/handlers/ticket-listed.handler");
const listing_repo_redis_1 = require("./infrastructure/redis/listing.repo.redis");
const listing_lock_service_1 = require("./infrastructure/redis/listing-lock.service");
const listing_lock_adapter_1 = require("./infrastructure/adapters/listing-lock.adapter");
const listing_repo_1 = require("./domain/repositories/listing.repo");
const listing_lock_port_1 = require("./application/ports/listing-lock.port");
let ListingModule = class ListingModule {
};
exports.ListingModule = ListingModule;
exports.ListingModule = ListingModule = __decorate([
    (0, common_1.Module)({
        imports: [
            cqrs_1.CqrsModule,
            catalog_module_1.CatalogModule,
            redis_module_1.RedisModule,
        ],
        providers: [
            listing_reserve_usecase_1.ReserveListingUseCase,
            ticket_listed_handler_1.TicketListedHandler,
            {
                provide: listing_repo_1.LISTING_REPOSITORY,
                useClass: listing_repo_redis_1.RedisListingRepository,
            },
            listing_lock_service_1.ListingLockService,
            {
                provide: listing_lock_port_1.LISTING_LOCK_PORT,
                useClass: listing_lock_adapter_1.ListingLockAdapter,
            },
        ],
        controllers: [
            listings_query_controller_1.ListingQueryController,
        ],
        exports: [
            listing_reserve_usecase_1.ReserveListingUseCase,
        ],
    })
], ListingModule);
//# sourceMappingURL=listing.module.js.map