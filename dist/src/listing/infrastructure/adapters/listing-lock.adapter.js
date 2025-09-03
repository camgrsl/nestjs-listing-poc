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
exports.ListingLockAdapter = void 0;
const common_1 = require("@nestjs/common");
const listing_lock_service_1 = require("../redis/listing-lock.service");
let ListingLockAdapter = class ListingLockAdapter {
    listingLockService;
    constructor(listingLockService) {
        this.listingLockService = listingLockService;
    }
    async acquireLock(listingId, customerId, durationMinutes = 15) {
        return this.listingLockService.acquireLock(listingId, customerId, durationMinutes);
    }
    async releaseLock(listingId, customerId) {
        return this.listingLockService.releaseLock(listingId, customerId);
    }
    async isLocked(listingId) {
        return this.listingLockService.isLocked(listingId);
    }
    async getLocker(listingId) {
        return this.listingLockService.getLocker(listingId);
    }
    async isLockedBy(listingId, customerId) {
        return this.listingLockService.isLockedBy(listingId, customerId);
    }
    async getLockTTL(listingId) {
        return this.listingLockService.getLockTTL(listingId);
    }
    async extendLock(listingId, customerId, additionalMinutes) {
        return this.listingLockService.extendLock(listingId, customerId, additionalMinutes);
    }
    async getCustomerLocks(customerId) {
        return this.listingLockService.getCustomerLocks(customerId);
    }
};
exports.ListingLockAdapter = ListingLockAdapter;
exports.ListingLockAdapter = ListingLockAdapter = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [listing_lock_service_1.ListingLockService])
], ListingLockAdapter);
//# sourceMappingURL=listing-lock.adapter.js.map