# Shared Module

This directory contains shared utilities, services, types, and other common functionality that can be used across different modules in the application.

## Structure

- `shared.module.ts` - The main shared module (marked as @Global)
- `index.ts` - Barrel exports for the shared module
- Additional subdirectories can be created for:
  - `types/` - Shared TypeScript types and interfaces
  - `utils/` - Utility functions and helpers
  - `services/` - Shared services
  - `guards/` - Shared guards
  - `decorators/` - Custom decorators
  - `pipes/` - Shared pipes
  - `interceptors/` - Shared interceptors

## Usage

The SharedModule is marked as `@Global()`, so you don't need to import it in every module. Just import it once in your AppModule and its providers will be available throughout the application.

```typescript
import { SharedModule } from './shared';
```
