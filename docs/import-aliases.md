# Import Path Aliases

This project uses TypeScript path aliases to avoid ugly relative imports like `../../../`. Instead of navigating up and down directory structures, you can use clean, semantic import paths.

## Available Aliases

### General Aliases
- `@/*` - Maps to `src/*` (root source directory)
- `@shared/*` - Maps to `src/shared/*` (shared utilities and infrastructure)

### Catalog Bounded Context Aliases
- `@catalog/*` - Maps to `src/catalog/*` (entire catalog context)
- `@catalog/domain/*` - Maps to `src/catalog/domain/*` (domain layer)
- `@catalog/application/*` - Maps to `src/catalog/application/*` (application layer)
- `@catalog/infrastructure/*` - Maps to `src/catalog/infrastructure/*` (infrastructure layer)
- `@catalog/interfaces/*` - Maps to `src/catalog/interfaces/*` (interface layer)

## Usage Examples

### Before (Relative Imports)
```typescript
// From: src/catalog/application/usecases/venue.create.usecase.ts
import { VenueAggregate } from '../../domain/aggregates/venue.aggregate';
import { VenueRepository } from '../../domain/repositories/venue.repo';
import { Uuid } from '../../../shared/value-objects/uuid.vo';

// From: src/catalog/interfaces/http/venue.command.controller.ts
import { CreateVenueUseCase } from '../../application/usecases/venue.create.usecase';
```

### After (Path Aliases)
```typescript
// From: src/catalog/application/usecases/venue.create.usecase.ts
import { VenueAggregate } from '@catalog/domain/aggregates/venue.aggregate';
import { VenueRepository } from '@catalog/domain/repositories/venue.repo';
import { Uuid } from '@shared/value-objects/uuid.vo';

// From: src/catalog/interfaces/http/venue.command.controller.ts
import { CreateVenueUseCase } from '@catalog/application/usecases/venue.create.usecase';
```

## Layer-Specific Import Guidelines

### Domain Layer (`@catalog/domain/*`)
```typescript
// Importing aggregates
import { VenueAggregate } from '@catalog/domain/aggregates/venue.aggregate';
import { EventAggregate } from '@catalog/domain/aggregates/event.aggregate';

// Importing events
import { VenueCreatedEvent } from '@catalog/domain/events/venue-created.event';

// Importing repositories (interfaces)
import { VenueRepository } from '@catalog/domain/repositories/venue.repo';

// Importing shared value objects
import { Uuid } from '@shared/value-objects/uuid.vo';
```

### Application Layer (`@catalog/application/*`)
```typescript
// Importing use cases
import { CreateVenueUseCase } from '@catalog/application/usecases/venue.create.usecase';

// Importing domain objects
import { VenueAggregate } from '@catalog/domain/aggregates/venue.aggregate';
import { VenueRepository } from '@catalog/domain/repositories/venue.repo';

// Importing shared utilities
import { Uuid } from '@shared/value-objects/uuid.vo';
```

### Infrastructure Layer (`@catalog/infrastructure/*`)
```typescript
// Importing repository implementations
import { VenuePrismaRepository } from '@catalog/infrastructure/prisma/venue.repo.prisma';

// Importing domain interfaces
import { VenueRepository } from '@catalog/domain/repositories/venue.repo';

// Importing shared services
import { UuidGenerator } from '@shared/ports/uuid.generator';
```

### Interface Layer (`@catalog/interfaces/*`)
```typescript
// Importing use cases
import { CreateVenueUseCase } from '@catalog/application/usecases/venue.create.usecase';
import { GetVenueUseCase } from '@catalog/application/usecases/venue.get.usecase';

// Importing DTOs and presenters
import { CreateVenueRequest } from '@catalog/interfaces/http/requests/create-venue.request';
import { VenuePresenter } from '@catalog/interfaces/http/presenters/venue.presenter';
```

## Cross-Bounded Context Communication

When communicating between bounded contexts, always use the client interface:

```typescript
// ❌ Don't import directly from other bounded contexts
import { SomeAggregate } from '@other-context/domain/aggregates/some.aggregate';

// ✅ Use the client interface instead
import { OtherContextClient } from '@other-context/interfaces/client/other-context.client';
```

## Migration Script

To migrate existing relative imports to path aliases, run:

```bash
node scripts/migrate-imports.js
```

This script will automatically:
1. Find all TypeScript files in the `src` directory
2. Replace relative imports with appropriate path aliases
3. Show you which files were updated

## IDE Configuration

### VS Code
Path aliases should work automatically with the `tsconfig.json` configuration. If you experience issues:

1. Restart the TypeScript language server: `Cmd+Shift+P` → "TypeScript: Restart TS Server"
2. Ensure you're using the workspace TypeScript version

### WebStorm/IntelliJ
Path aliases should be automatically detected from `tsconfig.json`. If not:

1. Go to Settings → Languages & Frameworks → TypeScript
2. Ensure "Use TypeScript Service" is enabled
3. Restart the IDE if necessary

## Testing

Jest is configured to understand these path aliases through the `moduleNameMapping` configuration in `package.json`. Your tests can use the same import paths as your source code.

## Building and Deployment

The TypeScript compiler uses the path aliases during compilation and resolves them to relative paths in the output. No additional configuration is needed for deployment.

## Adding New Bounded Contexts

When adding a new bounded context (e.g., `payment`), add the corresponding path aliases to `tsconfig.json`:

```json
{
  "compilerOptions": {
    "paths": {
      // ... existing paths ...
      "@payment/*": ["src/payment/*"],
      "@payment/domain/*": ["src/payment/domain/*"],
      "@payment/application/*": ["src/payment/application/*"],
      "@payment/infrastructure/*": ["src/payment/infrastructure/*"],
      "@payment/interfaces/*": ["src/payment/interfaces/*"]
    }
  }
}
```

And update the Jest configuration in `package.json`:

```json
{
  "jest": {
    "moduleNameMapping": {
      // ... existing mappings ...
      "^@payment/(.*)$": "<rootDir>/payment/$1",
      "^@payment/domain/(.*)$": "<rootDir>/payment/domain/$1",
      "^@payment/application/(.*)$": "<rootDir>/payment/application/$1",
      "^@payment/infrastructure/(.*)$": "<rootDir>/payment/infrastructure/$1",
      "^@payment/interfaces/(.*)$": "<rootDir>/payment/interfaces/$1"
    }
  }
}
```

## Benefits

1. **Readability**: Clear, semantic import paths
2. **Maintainability**: No need to update imports when moving files
3. **IDE Support**: Better autocomplete and navigation
4. **Consistency**: Standardized import patterns across the codebase
5. **Refactoring**: Easier to refactor directory structures
