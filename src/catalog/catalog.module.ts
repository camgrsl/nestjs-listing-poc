import { Module } from '@nestjs/common';
import { CqrsModule } from '@nestjs/cqrs';

// Domain repositories
import { EVENT_REPOSITORY } from './domain/repositories/event.repo';
import { ARTIST_REPOSITORY } from './domain/repositories/artist.repo';
import { VENUE_REPOSITORY } from './domain/repositories/venue.repo';

// Infrastructure
import { CatalogPrismaService } from './infrastructure/prisma/prisma.service';
import { EventRepositoryPrisma } from './infrastructure/prisma/event.repo.prisma';
import { ArtistRepositoryPrisma } from './infrastructure/prisma/artist.repo.prisma';
import { VenueRepositoryPrisma } from './infrastructure/prisma/venue.repo.prisma';

// Use cases
import { CreateEventUseCase } from './application/usecases/event.create.usecase';
import { GetEventUseCase } from './application/usecases/event.get.usecase';
import { GetEventBySlugUseCase } from './application/usecases/event.get-by-slug.usecase';
import { ListEventsUseCase } from './application/usecases/event.list.usecase';
import { CreateArtistUseCase } from './application/usecases/artist.create.usecase';
import { GetArtistUseCase } from './application/usecases/artist.get.usecase';
import { ListArtistsUseCase } from './application/usecases/artist.list.usecase';
import { CreateVenueUseCase } from './application/usecases/venue.create.usecase';
import { GetVenueUseCase } from './application/usecases/venue.get.usecase';
import { ListVenuesUseCase } from './application/usecases/venue.list.usecase';

// Controllers
import { EventCommandController } from './interfaces/http/event.command.controller';
import { EventsQueryController } from './interfaces/http/events.query.controller';
import { ArtistCommandController } from './interfaces/http/artist.command.controller';
import { ArtistsQueryController } from './interfaces/http/artists.query.controller';
import { VenueCommandController } from './interfaces/http/venue.command.controller';
import { VenuesQueryController } from './interfaces/http/venues.query.controller';

// Client
import { CatalogClient } from './interfaces/client/catalog.client';

@Module({
  imports: [CqrsModule],
  providers: [
    // Infrastructure
    CatalogPrismaService,
    
    // Repository implementations
    { provide: EVENT_REPOSITORY, useClass: EventRepositoryPrisma },
    { provide: ARTIST_REPOSITORY, useClass: ArtistRepositoryPrisma },
    { provide: VENUE_REPOSITORY, useClass: VenueRepositoryPrisma },
    
    // Use cases
    CreateEventUseCase,
    GetEventUseCase,
    GetEventBySlugUseCase,
    ListEventsUseCase,
    CreateArtistUseCase,
    GetArtistUseCase,
    ListArtistsUseCase,
    CreateVenueUseCase,
    GetVenueUseCase,
    ListVenuesUseCase,
    
    // Client
    CatalogClient,
  ],
  controllers: [
    EventCommandController,
    EventsQueryController,
    ArtistCommandController,
    ArtistsQueryController,
    VenueCommandController,
    VenuesQueryController,
  ],
  exports: [
    // Only export the client for cross-BC communication
    CatalogClient,
  ],
})
export class CatalogModule {}
