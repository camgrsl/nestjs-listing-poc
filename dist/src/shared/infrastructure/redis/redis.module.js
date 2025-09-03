"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.RedisModule = exports.REDIS_LOCK_CLIENT = exports.REDIS_CLIENT = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const ioredis_1 = __importDefault(require("ioredis"));
exports.REDIS_CLIENT = Symbol('REDIS_CLIENT');
exports.REDIS_LOCK_CLIENT = Symbol('REDIS_LOCK_CLIENT');
let RedisModule = class RedisModule {
    async onModuleDestroy() {
    }
};
exports.RedisModule = RedisModule;
exports.RedisModule = RedisModule = __decorate([
    (0, common_1.Global)(),
    (0, common_1.Module)({
        imports: [config_1.ConfigModule],
        providers: [
            {
                provide: exports.REDIS_CLIENT,
                useFactory: (configService) => {
                    const redisUrl = configService.get('REDIS_URL', 'redis://localhost:6379');
                    const redis = new ioredis_1.default(redisUrl, {
                        db: 0,
                        enableReadyCheck: true,
                        maxRetriesPerRequest: 3,
                        lazyConnect: true,
                    });
                    redis.on('connect', () => {
                        console.log('✅ Redis main client connected');
                    });
                    redis.on('error', (error) => {
                        console.error('❌ Redis main client error:', error);
                    });
                    return redis;
                },
                inject: [config_1.ConfigService],
            },
            {
                provide: exports.REDIS_LOCK_CLIENT,
                useFactory: (configService) => {
                    const redisUrl = configService.get('REDIS_URL', 'redis://localhost:6379');
                    const redis = new ioredis_1.default(redisUrl, {
                        db: 1,
                        enableReadyCheck: true,
                        maxRetriesPerRequest: 3,
                        lazyConnect: true,
                    });
                    redis.on('connect', () => {
                        console.log('✅ Redis lock client connected');
                    });
                    redis.on('error', (error) => {
                        console.error('❌ Redis lock client error:', error);
                    });
                    return redis;
                },
                inject: [config_1.ConfigService],
            },
        ],
        exports: [exports.REDIS_CLIENT, exports.REDIS_LOCK_CLIENT],
    })
], RedisModule);
//# sourceMappingURL=redis.module.js.map