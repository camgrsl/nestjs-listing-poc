# Clean Architecture with NestJS Bounded Contexts

This project follows Clean Architecture principles organized into bounded contexts (NestJS modules). Each bounded context is self-contained with its own domain, application, infrastructure, and interface layers.

## Bounded Context Structure

Each bounded context follows this exact structure under `src/{context-name}/`:

```
src/{context-name}/
  domain/
    aggregates/
      {entity}.aggregate.ts          # Aggregate Root - owns invariants, records domain events
    entities/
      {entity}.entity.ts             # Domain entities (optional if part of aggregate)
    value-objects/
      {name}.vo.ts                   # Value objects
    events/
      {event-name}.event.ts          # Domain events
    repositories/
      {entity}.repo.ts               # Repository interface (port)
  application/
    usecases/
      {action}.usecase.ts            # Use cases - application logic
    projections/
      {name}.projector.ts            # Event subscribers for read models (same BC events)
    handlers/
      {event-name}.handler.ts        # Event handlers for cross-BC events
  infrastructure/
    prisma/
      prisma.service.ts              # Database service
      {entity}.repo.prisma.ts        # Repository implementation
    outbox/
      outbox.publisher.ts            # Event publishing (optional)
  interfaces/
    http/
      dto/
        {action}.request.ts          # Request DTOs
        {entity}.presenter.ts        # Response presenters
      {entity}.command.controller.ts # Write operations
      {entity}.query.controller.ts   # Read operations
    client/
      {entity}.client.ts             # Exported facade for other BCs
      dto/
        {entity}.client.dto.ts       # DTOs for cross-BC communication
  {context-name}.module.ts           # NestJS module - exports Client
```

## Layer Responsibilities

### Domain Layer (`domain/`)
- **Aggregates**: Business logic, invariants, domain events (extends NestJS CQRS AggregateRoot)
- **Entities**: Domain objects with identity
- **Value Objects**: Immutable objects without identity
- **Events**: Domain events for communication (implements IEvent from @nestjs/cqrs)
- **Repositories**: Interfaces for persistence (ports)

### Application Layer (`application/`)
- **Use Cases**: Orchestrate domain objects, handle business workflows (use EventPublisher to commit events)
- **Projections**: Subscribe to domain events from same BC, update read models
- **Handlers**: Handle events from other bounded contexts (cross-BC communication)

### Infrastructure Layer (`infrastructure/`)
- **Prisma**: Database implementations
- **Outbox**: Event publishing mechanisms
- **External Services**: Third-party integrations

### Interface Layer (`interfaces/`)
- **HTTP**: Controllers, DTOs, presenters for REST API
- **Client**: Exported facades for inter-BC communication

## Naming Conventions

### Files
- Aggregates: `{entity}.aggregate.ts`
- Entities: `{entity}.entity.ts`
- Value Objects: `{name}.vo.ts`
- Events: `{event-name}.event.ts`
- Use Cases: `{action}.usecase.ts`
- Projections: `{name}.projector.ts`
- Handlers: `{event-name}.handler.ts`
- Controllers: `{entity}.{type}.controller.ts` (command/query)
- Clients: `{entity}.client.ts`
- Client DTOs: `{entity}.client.dto.ts`

### Classes
- Aggregates: `{Entity}Aggregate`
- Entities: `{Entity}Entity`
- Value Objects: `{Name}VO`
- Events: `{EventName}Event`
- Use Cases: `{Action}UseCase`
- Projections: `{Name}Projector`
- Handlers: `{EventName}Handler`
- Controllers: `{Entity}{Type}Controller`
- Clients: `{Entity}Client`
- Client DTOs: `{Entity}ClientDto`

## Inter-BC Communication

### Critical Rules for Cross-BC Communication

1. **Only through Client interfaces**: Use `interfaces/client/{entity}.client.ts`
2. **No direct imports**: Never import domain/application/infrastructure from other BCs
3. **DTOs only**: Clients MUST return DTOs, never domain objects
4. **Event-driven**: Use domain events for loose coupling
5. **Facade pattern**: Clients expose only necessary operations

### Client DTO Requirements

**IMPORTANT**: Cross-BC clients must return DTOs to prevent domain object leakage:

```typescript
// ❌ WRONG - Returns domain aggregate
async getEventById(eventId: string): Promise<EventAggregate | null> {
  return await this.getEventUseCase.execute(eventId);
}

// ✅ CORRECT - Returns DTO
async getEventById(eventId: string): Promise<EventClientDto | null> {
  const event = await this.getEventUseCase.execute(eventId);
  return event ? this.mapEventToDto(event) : null;
}
```

### Client Structure

Each client should include:
- Public methods that return DTOs
- Private mapper methods to convert aggregates to DTOs
- DTOs in `dto/` subdirectory

```typescript
@Injectable()
export class CatalogClient {
  async getEventById(eventId: string): Promise<EventClientDto | null> {
    const event = await this.getEventUseCase.execute(eventId);
    return event ? this.mapEventToDto(event) : null;
  }

  private mapEventToDto(event: EventAggregate): EventClientDto {
    return new EventClientDto(
      event.id.value,
      event.title,
      event.startsAt,
      event.venueId?.value,
      event.artistIds.map(id => id.value),
    );
  }
}
```

## Module Organization

Each bounded context module (`src/{context-name}/{context-name}.module.ts`):
- Exports only the Client interface
- Imports required infrastructure modules
- Registers use cases, repositories, and controllers
- Keeps internal structure private

## CQRS Implementation

This project uses NestJS CQRS for event-driven architecture and domain event handling.

### Setup

1. **Root Module**: Import `CqrsModule.forRoot()` in `app.module.ts`
2. **Bounded Context Modules**: Import `CqrsModule` in each bounded context module
3. **Dependencies**: Install `@nestjs/cqrs` package

### Aggregate Implementation

```typescript
import { AggregateRoot } from '@nestjs/cqrs';
import { ArtistCreatedEvent } from '../events/artist-created.event';

export class ArtistAggregate extends AggregateRoot {
  private constructor(
    private readonly _id: Uuid,
    private _name: string,
  ) {
    super(); // Call AggregateRoot constructor
  }

  static create(id: Uuid, name: string): ArtistAggregate {
    const artist = new ArtistAggregate(id, name.trim());
    artist.apply(new ArtistCreatedEvent(id, name.trim())); // Record event
    return artist;
  }

  updateName(name: string): void {
    const oldName = this._name;
    const newName = name.trim();
    
    if (oldName !== newName) {
      this._name = newName;
      this.apply(new ArtistNameUpdatedEvent(this._id, oldName, newName));
    }
  }
}
```

### Domain Events

```typescript
import { IEvent } from '@nestjs/cqrs';
import { Uuid } from '../../../shared/value-objects/uuid.vo';

export class ArtistCreatedEvent implements IEvent {
  constructor(
    public readonly artistId: Uuid,
    public readonly name: string,
  ) {}
}
```

### Use Case with Event Publishing

```typescript
import { EventPublisher } from '@nestjs/cqrs';

@Injectable()
export class CreateArtistUseCase {
  constructor(
    @Inject(ARTIST_REPOSITORY)
    private readonly artistRepository: ArtistRepository,
    private readonly eventPublisher: EventPublisher,
  ) {}

  async execute(command: CreateArtistCommand): Promise<string> {
    const artistId = Uuid.generate();
    const artist = ArtistAggregate.create(artistId, command.name);

    // Merge event publisher context and commit events
    const artistWithEvents = this.eventPublisher.mergeObjectContext(artist);
    await this.artistRepository.save(artistWithEvents);
    artistWithEvents.commit(); // Publish recorded events

    return artistId.value;
  }
}
```

## Best Practices

### Event Handling Strategy (NestJS CQRS)
- **Aggregates**: Extend `AggregateRoot` from `@nestjs/cqrs` and use `apply()` to record events
- **Events**: Implement `IEvent` interface from `@nestjs/cqrs`
- **Use Cases**: Inject `EventPublisher` to merge event context and call `commit()` to publish events
- **Projections**: Handle events from the same BC to update read models (e.g., Redis, Elasticsearch)
- **Handlers**: Handle events from other BCs for cross-context integration
- **Event Bus**: Use NestJS CQRS EventBus for event distribution

### Avoid Over-Engineering
- Start simple, add complexity only when needed
- Don't create entities if they can be part of aggregates
- Use value objects for simple, immutable data
- Keep projections and handlers focused on single responsibilities

### Dependencies
- Domain layer has NO dependencies on other layers
- Application layer depends only on domain
- Infrastructure implements domain interfaces
- Interfaces orchestrate application use cases

### Testing
- Unit test domain logic in aggregates/entities
- Integration test use cases with mocked repositories
- E2E test through HTTP controllers

## Example Implementation

For a Ticket bounded context:
- Aggregate: `TicketAggregate` manages ticket lifecycle
- Events: `TicketListedEvent`, `ListingReservedEvent`
- Use Cases: `ListTicketUseCase`, `ReserveListingUseCase`
- Client: `TicketClient` exposes `reserve()`, `release()`, `markSold()`
- Client DTOs: `TicketClientDto`, `ListingClientDto`
- Controllers: `TicketCommandController`, `ListingsQueryController`

## Project Structure

```
src/
  {bounded-context-1}/     # e.g., ticket/
  {bounded-context-2}/     # e.g., payment/
  {bounded-context-3}/     # e.g., user/
  shared/                  # Cross-cutting concerns
  app.module.ts           # Root application module
  main.ts                 # Application entry point
```

## Shared Module

Use [shared/shared.module.ts](mdc:src/shared/shared.module.ts) for:
- Cross-cutting concerns (logging, validation)
- Common utilities and helpers
- Infrastructure services used by multiple BCs
- NOT for business logic or domain concepts
