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
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ListingLockService = void 0;
const common_1 = require("@nestjs/common");
const redis_module_1 = require("../../../shared/infrastructure/redis/redis.module");
const ioredis_1 = __importDefault(require("ioredis"));
let ListingLockService = class ListingLockService {
    redis;
    DEFAULT_LOCK_DURATION = 900;
    constructor(redis) {
        this.redis = redis;
    }
    async acquireLock(listingId, customerId, durationMinutes = 15) {
        const key = listingId.value;
        const ttl = durationMinutes * 60;
        try {
            const setResult = await this.redis.setnx(key, customerId);
            if (setResult === 1) {
                await this.redis.expire(key, ttl);
                console.log(`✅ Acquired lock for listing ${key} by customer ${customerId} for ${durationMinutes} minutes`);
                return true;
            }
            else {
                console.log(`❌ Failed to acquire lock for listing ${key} - already locked`);
                return false;
            }
        }
        catch (error) {
            console.error(`Failed to acquire lock for listing ${key}:`, error);
            return false;
        }
    }
    async releaseLock(listingId, customerId) {
        const key = listingId.value;
        try {
            const currentOwner = await this.redis.get(key);
            if (currentOwner === customerId) {
                await this.redis.del(key);
                return true;
            }
            else if (currentOwner === null) {
                return true;
            }
            else {
                return false;
            }
        }
        catch (error) {
            console.error(`Failed to release lock for listing ${key}:`, error);
            return false;
        }
    }
    async isLocked(listingId) {
        const key = listingId.value;
        try {
            const exists = await this.redis.exists(key);
            return exists === 1;
        }
        catch (error) {
            console.error(`Failed to check lock status for listing ${key}:`, error);
            return false;
        }
    }
    async getLocker(listingId) {
        const key = listingId.value;
        try {
            const customerId = await this.redis.get(key);
            return customerId;
        }
        catch (error) {
            console.error(`Failed to get locker for listing ${key}:`, error);
            return null;
        }
    }
    async isLockedBy(listingId, customerId) {
        const locker = await this.getLocker(listingId);
        return locker === customerId;
    }
    async getLockTTL(listingId) {
        const key = listingId.value;
        try {
            const ttl = await this.redis.ttl(key);
            return ttl > 0 ? ttl : 0;
        }
        catch (error) {
            console.error(`Failed to get TTL for listing ${key}:`, error);
            return 0;
        }
    }
    async extendLock(listingId, customerId, additionalMinutes) {
        const key = listingId.value;
        const additionalSeconds = additionalMinutes * 60;
        try {
            const currentOwner = await this.redis.get(key);
            if (currentOwner === customerId) {
                const currentTTL = await this.redis.ttl(key);
                if (currentTTL > 0) {
                    const newTTL = currentTTL + additionalSeconds;
                    await this.redis.expire(key, newTTL);
                    return true;
                }
                else {
                    console.log(`❌ Lock for listing ${key} has no TTL or already expired`);
                    return false;
                }
            }
            else {
                console.log(`❌ Failed to extend lock for listing ${key} - not owned by customer ${customerId}`);
                return false;
            }
        }
        catch (error) {
            console.error(`Failed to extend lock for listing ${key}:`, error);
            return false;
        }
    }
    async getCustomerLocks(customerId) {
        try {
            return [];
        }
        catch (error) {
            console.error(`Failed to get locks for customer ${customerId}:`, error);
            return [];
        }
    }
};
exports.ListingLockService = ListingLockService;
exports.ListingLockService = ListingLockService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(redis_module_1.REDIS_LOCK_CLIENT)),
    __metadata("design:paramtypes", [ioredis_1.default])
], ListingLockService);
//# sourceMappingURL=listing-lock.service.js.map