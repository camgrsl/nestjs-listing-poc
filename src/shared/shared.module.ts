import { Global, Module } from '@nestjs/common';

/**
 * SharedModule - Global module for shared utilities, services, and components
 * 
 * This module is marked as @Global() so it doesn't need to be imported
 * in every module that wants to use its providers.
 * 
 * Add shared services, utilities, and other common functionality here.
 */
@Global()
@Module({
  imports: [],
  providers: [],
  exports: [],
})
export class SharedModule {}
