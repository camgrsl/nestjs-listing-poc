# NestJS Docker Development Makefile

.PHONY: help build up down logs shell seed clean restart test test-watch test-cov test-e2e test-integration

help: ## Show this help message
	@echo "Available commands:"
	@grep -E '^[a-zA-Z_-]+:.*?## .*$$' $(MAKEFILE_LIST) | sort | awk 'BEGIN {FS = ":.*?## "}; {printf "\033[36m%-15s\033[0m %s\n", $$1, $$2}'

build: ## Build Docker containers
	docker-compose build

up: ## Start all services
	docker-compose up -d

down: ## Stop all services
	docker-compose down

logs: ## Show logs from all services
	docker-compose logs -f

shell: ## Open shell in API container
	docker-compose exec api sh

seed: ## Seed the database (run this after containers are up)
	docker-compose exec api npm run db:seed

clean: ## Remove all containers, volumes, and images
	docker-compose down -v --rmi all

restart: ## Restart all services
	docker-compose restart

# Testing
test: ## Run all unit tests
	docker-compose exec api npm run test

test-watch: ## Run tests in watch mode
	docker-compose exec api npm run test:watch

test-cov: ## Run tests with coverage report
	docker-compose exec api npm run test:cov

test-e2e: ## Run end-to-end tests
	docker-compose exec api npm run test:e2e

test-integration: ## Run integration tests
	docker-compose exec api npm run test:integration

# Database operations
db-reset: ## Reset database and run migrations
	docker-compose exec api npx prisma migrate reset --force

db-push: ## Push schema changes to database
	docker-compose exec api npx prisma db push

db-studio: ## Start Prisma Studio service (http://localhost:5555)
	docker-compose up -d prisma-studio

db-studio-stop: ## Stop Prisma Studio service
	docker-compose stop prisma-studio

# Development shortcuts
dev: build up ## Build and start development environment

dev-seed: dev seed ## Start development environment and seed database

dev-full: build up db-studio ## Start full development environment with Prisma Studio

models-doc: ## Generate Prisma documentation
	docker-compose exec api npx prisma generate

seed-melbourne: ## Seed Melbourne venue with event and 100 tickets
	docker-compose exec api npm run seed:melbourne
