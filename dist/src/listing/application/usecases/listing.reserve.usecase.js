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
exports.ReserveListingUseCase = void 0;
const common_1 = require("@nestjs/common");
const uuid_vo_1 = require("../../../shared/value-objects/uuid.vo");
const listing_repo_1 = require("../../domain/repositories/listing.repo");
const listing_lock_port_1 = require("../ports/listing-lock.port");
let ReserveListingUseCase = class ReserveListingUseCase {
    listingRepository;
    listingLockPort;
    constructor(listingRepository, listingLockPort) {
        this.listingRepository = listingRepository;
        this.listingLockPort = listingLockPort;
    }
    async execute(command) {
        const listingId = uuid_vo_1.Uuid.create(command.listingId);
        try {
            const listing = await this.listingRepository.findById(listingId);
            if (!listing) {
                return {
                    success: false,
                    listingId: command.listingId,
                    customerId: command.customerId,
                    message: 'Listing not found'
                };
            }
            if (!listing.canBeReserved()) {
                return {
                    success: false,
                    listingId: command.listingId,
                    customerId: command.customerId,
                    message: 'Listing cannot be reserved (ticket not listed)'
                };
            }
            const lockAcquired = await this.listingLockPort.acquireLock(listingId, command.customerId, command.durationMinutes || 15);
            if (!lockAcquired) {
                return {
                    success: false,
                    listingId: command.listingId,
                    customerId: command.customerId,
                    message: 'Listing is already reserved by another customer'
                };
            }
            listing.reserve(command.customerId, command.durationMinutes || 15);
            await this.listingRepository.save(listing);
            const lockTTL = await this.listingLockPort.getLockTTL(listingId);
            return {
                success: true,
                listingId: command.listingId,
                customerId: command.customerId,
                lockTTL,
                message: 'Listing reserved successfully'
            };
        }
        catch (error) {
            return {
                success: false,
                listingId: command.listingId,
                customerId: command.customerId,
                message: error instanceof Error ? error.message : 'Reservation failed'
            };
        }
    }
};
exports.ReserveListingUseCase = ReserveListingUseCase;
exports.ReserveListingUseCase = ReserveListingUseCase = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(listing_repo_1.LISTING_REPOSITORY)),
    __param(1, (0, common_1.Inject)(listing_lock_port_1.LISTING_LOCK_PORT)),
    __metadata("design:paramtypes", [Object, Object])
], ReserveListingUseCase);
//# sourceMappingURL=listing.reserve.usecase.js.map