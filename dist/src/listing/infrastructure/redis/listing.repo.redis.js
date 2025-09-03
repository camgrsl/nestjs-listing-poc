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
exports.RedisListingRepository = void 0;
const common_1 = require("@nestjs/common");
const cqrs_1 = require("@nestjs/cqrs");
const listing_aggregate_1 = require("../../domain/aggregates/listing.aggregate");
const redis_module_1 = require("../../../shared/infrastructure/redis/redis.module");
const base_repository_1 = require("../../../shared/infrastructure/repositories/base.repository");
const ioredis_1 = __importDefault(require("ioredis"));
let RedisListingRepository = class RedisListingRepository extends base_repository_1.BaseRepository {
    redis;
    LISTING_KEY_PREFIX = 'listing:';
    EVENT_LIST_SET_PREFIX = 'event:';
    EVENT_LIST_BY_PRICE_PREFIX = 'event:';
    EVENT_LIST_BY_TIME_PREFIX = 'event:';
    constructor(redis, eventPublisher) {
        super(eventPublisher);
        this.redis = redis;
    }
    getRedisKey(id) {
        return `${this.LISTING_KEY_PREFIX}${id.value}`;
    }
    async save(listing) {
        await this.saveAndPublishEvents(listing);
    }
    async performSave(listing) {
        const key = this.getRedisKey(listing.id);
        const data = listing.toJSON();
        const eventId = listing.eventInfo.id;
        const listingId = listing.id.value;
        const price = listing.ticketInfo.listingPrice.amount;
        const updatedAt = Math.floor(new Date(data.updatedAt).getTime() / 1000);
        const setKey = `${this.EVENT_LIST_SET_PREFIX}${eventId}:listings`;
        const zPriceKey = `${this.EVENT_LIST_BY_PRICE_PREFIX}${eventId}:listings:by_price`;
        const zTimeKey = `${this.EVENT_LIST_BY_TIME_PREFIX}${eventId}:listings:by_time`;
        try {
            const pipe = this.redis.pipeline();
            pipe.call('JSON.SET', key, '$', JSON.stringify(data));
            pipe.sadd(setKey, listingId);
            pipe.zadd(zPriceKey, price, listingId);
            pipe.zadd(zTimeKey, updatedAt, listingId);
            await pipe.exec();
        }
        catch (error) {
            throw new Error(`Failed to save listing ${key}: ${error.message}`);
        }
    }
    async findById(id) {
        const key = this.getRedisKey(id);
        try {
            const data = await this.redis.call('JSON.GET', key, '$');
            if (!data || data === 'null') {
                return null;
            }
            const parsedArray = JSON.parse(data);
            const parsedData = Array.isArray(parsedArray) ? parsedArray[0] : parsedArray;
            return listing_aggregate_1.ListingAggregate.fromJSON(parsedData);
        }
        catch (error) {
            if (error.message?.includes('not found') || error.message?.includes('does not exist')) {
                return null;
            }
            throw new Error(`Failed to find listing ${key}: ${error.message}`);
        }
    }
    async delete(id) {
        const key = this.getRedisKey(id);
        try {
            const data = await this.redis.call('JSON.GET', key, '$');
            let eventId = null;
            if (data && data !== 'null') {
                const parsedArray = JSON.parse(data);
                const parsedData = Array.isArray(parsedArray) ? parsedArray[0] : parsedArray;
                eventId = parsedData?.eventInfo?.id ?? null;
            }
            const pipe = this.redis.pipeline();
            pipe.call('JSON.DEL', key, '$');
            if (eventId) {
                const listingId = id.value;
                const setKey = `${this.EVENT_LIST_SET_PREFIX}${eventId}:listings`;
                const zPriceKey = `${this.EVENT_LIST_BY_PRICE_PREFIX}${eventId}:listings:by_price`;
                const zTimeKey = `${this.EVENT_LIST_BY_TIME_PREFIX}${eventId}:listings:by_time`;
                pipe.srem(setKey, listingId);
                pipe.zrem(zPriceKey, listingId);
                pipe.zrem(zTimeKey, listingId);
            }
            await pipe.exec();
        }
        catch (error) {
            throw new Error(`Failed to delete listing ${key}: ${error.message}`);
        }
    }
    async exists(id) {
        const key = this.getRedisKey(id);
        try {
            const result = await this.redis.call('JSON.TYPE', key, '$');
            return result !== null && result !== 'null';
        }
        catch (error) {
            return false;
        }
    }
    async findByEventId(eventId, options = {}) {
        const sort = options.sort ?? 'price_asc';
        const offset = options.offset ?? 0;
        const limit = options.limit ?? 50;
        const zPriceKey = `${this.EVENT_LIST_BY_PRICE_PREFIX}${eventId.value}:listings:by_price`;
        const zTimeKey = `${this.EVENT_LIST_BY_TIME_PREFIX}${eventId.value}:listings:by_time`;
        let ids = [];
        try {
            switch (sort) {
                case 'price_asc':
                    ids = (await this.redis.zrange(zPriceKey, offset, offset + limit - 1));
                    break;
                case 'price_desc':
                    ids = (await this.redis.zrevrange(zPriceKey, offset, offset + limit - 1));
                    break;
                case 'time_asc':
                    ids = (await this.redis.zrange(zTimeKey, offset, offset + limit - 1));
                    break;
                case 'time_desc':
                    ids = (await this.redis.zrevrange(zTimeKey, offset, offset + limit - 1));
                    break;
                default:
                    ids = (await this.redis.zrange(zPriceKey, offset, offset + limit - 1));
            }
            if (ids.length === 0) {
                return [];
            }
            const pipe = this.redis.pipeline();
            for (const idStr of ids) {
                pipe.call('JSON.GET', `${this.LISTING_KEY_PREFIX}${idStr}`, '$');
            }
            const results = await pipe.exec();
            if (!results) {
                return [];
            }
            const listings = [];
            for (const [, json] of results) {
                if (!json || json === 'null')
                    continue;
                const parsedArray = JSON.parse(json);
                const parsedData = Array.isArray(parsedArray) ? parsedArray[0] : parsedArray;
                listings.push(listing_aggregate_1.ListingAggregate.fromJSON(parsedData));
            }
            return listings;
        }
        catch (error) {
            throw new Error(`Failed to find listings for event ${eventId.value}: ${error.message}`);
        }
    }
    async countByEventId(eventId) {
        const setKey = `${this.EVENT_LIST_SET_PREFIX}${eventId.value}:listings`;
        try {
            const count = await this.redis.scard(setKey);
            return typeof count === 'number' ? count : parseInt(String(count), 10);
        }
        catch (error) {
            throw new Error(`Failed to count listings for event ${eventId.value}: ${error.message}`);
        }
    }
};
exports.RedisListingRepository = RedisListingRepository;
exports.RedisListingRepository = RedisListingRepository = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, common_1.Inject)(redis_module_1.REDIS_CLIENT)),
    __metadata("design:paramtypes", [ioredis_1.default,
        cqrs_1.EventPublisher])
], RedisListingRepository);
//# sourceMappingURL=listing.repo.redis.js.map