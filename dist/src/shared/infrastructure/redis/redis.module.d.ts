export declare const REDIS_CLIENT: unique symbol;
export declare const REDIS_LOCK_CLIENT: unique symbol;
export declare class RedisModule {
    onModuleDestroy(): Promise<void>;
}
