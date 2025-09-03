# NestJS Clean Architecture Setup Guide

This guide will help you set up and run the NestJS application with database seeding.

## Prerequisites

- Docker and Docker Compose
- Make (optional, for easier commands)

## Quick Start

### Option 1: Using Make (Recommended)

```bash
# Install dependencies and start development environment
make dev

# Seed the database with test data
make seed

# View logs
make logs

# Open shell in container
make shell
```

### Option 2: Using Docker Compose Directly

```bash
# Build and start services
docker-compose up --build -d

# Seed the database
docker-compose exec api npm run db:seed

# View logs
docker-compose logs -f api
```

### Option 3: Local Development

```bash
# Install dependencies
npm install

# Start PostgreSQL and Redis (using Docker)
docker-compose up postgres redis -d

# Set environment variables
export DATABASE_URL="postgresql://postgres:password@localhost:5432/nestjs_db"
export REDIS_URL="redis://localhost:6379"

# Push database schema
npx prisma db push

# Generate Prisma client
npx prisma generate

# Seed database
npm run db:seed

# Start application
npm run start:dev
```

## Database Seeding

The seed script creates:
- **1000 Artists** with realistic names and descriptions
- **100 Venues** with names, addresses, cities, and capacities
- **1000 Events** with titles, dates, and artist/venue associations

### Manual Seeding

```bash
# Seed database (container must be running)
docker-compose exec api npm run db:seed

# Or using Make
make seed
```

### Automatic Seeding on Startup

Set `SEED_DATABASE=true` in docker-compose.yml to seed automatically when the container starts:

```yaml
environment:
  - SEED_DATABASE=true
```

## Available Commands

### Make Commands
- `make help` - Show all available commands
- `make dev` - Build and start development environment
- `make dev-full` - Start full development environment with Prisma Studio
- `make dev-seed` - Start environment and seed database
- `make seed` - Seed the database
- `make logs` - Show application logs
- `make shell` - Open shell in API container
- `make clean` - Remove all containers and volumes
- `make db-reset` - Reset database and run migrations
- `make db-studio` - Start Prisma Studio (http://localhost:5555)
- `make db-studio-stop` - Stop Prisma Studio
- `make models-doc` - Generate Prisma documentation

### NPM Scripts
- `npm run db:seed` - Run database seeding
- `npm run start:dev` - Start development server
- `npm run build` - Build application
- `npm run test` - Run tests

## Database Management

### Prisma Studio
Access the database GUI at http://localhost:5555:
```bash
make db-studio
# or
docker-compose up -d prisma-studio
```

Stop Prisma Studio:
```bash
make db-studio-stop
# or
docker-compose stop prisma-studio
```

### Reset Database
```bash
make db-reset
# or
docker-compose exec api npx prisma migrate reset --force
```

### Push Schema Changes
```bash
make db-push
# or
docker-compose exec api npx prisma db push
```

## Services

- **API**: http://localhost:9003
- **PostgreSQL**: localhost:5432
- **Redis**: localhost:6379
- **RedisInsight**: http://localhost:8001
- **Prisma Studio**: http://localhost:5555

## Environment Variables

- `DATABASE_URL`: PostgreSQL connection string
- `REDIS_URL`: Redis connection string
- `SEED_DATABASE`: Set to 'true' to seed on startup
- `NODE_ENV`: Environment (development/production)

## Troubleshooting

### Prisma Client Issues
If you encounter Prisma client issues:
```bash
docker-compose exec api npx prisma generate
```

### Database Connection Issues
Ensure PostgreSQL is running and accessible:
```bash
docker-compose logs postgres
```

### Seeding Fails
Check if the database schema is up to date:
```bash
docker-compose exec api npx prisma db push
```

## Project Structure

This project follows Clean Architecture with bounded contexts:
- `src/catalog/` - Catalog bounded context (Artists, Venues, Events)
- `src/shared/` - Shared utilities and infrastructure
- `prisma/` - Database schema and seed scripts
