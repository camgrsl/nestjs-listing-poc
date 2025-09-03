import { Module, Global } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import Redis from 'ioredis';

export const REDIS_CLIENT = Symbol('REDIS_CLIENT');
export const REDIS_LOCK_CLIENT = Symbol('REDIS_LOCK_CLIENT');

/**
 * RedisModule
 * 
 * Global module that provides Redis clients for the application.
 * Configures separate Redis clients for different use cases:
 * - Main Redis client (DB 0) for general data storage
 * - Lock Redis client (DB 1) for distributed locking
 */
@Global()
@Module({
  imports: [ConfigModule],
  providers: [
    {
      provide: REDIS_CLIENT,
      useFactory: (configService: ConfigService) => {
        const redisUrl = configService.get<string>('REDIS_URL', 'redis://localhost:6379');
        
        const redis = new Redis(redisUrl, {
          db: 0, // Main database for listings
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
      inject: [ConfigService],
    },
    {
      provide: REDIS_LOCK_CLIENT,
      useFactory: (configService: ConfigService) => {
        const redisUrl = configService.get<string>('REDIS_URL', 'redis://localhost:6379');
        
        const redis = new Redis(redisUrl, {
          db: 1, // Separate database for locks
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
      inject: [ConfigService],
    },
  ],
  exports: [REDIS_CLIENT, REDIS_LOCK_CLIENT],
})
export class RedisModule {
  /**
   * Optional: Add cleanup on module destroy
   */
  async onModuleDestroy() {
    // Cleanup would be handled here if needed
  }
}
