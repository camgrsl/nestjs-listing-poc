"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const core_1 = require("@nestjs/core");
const app_module_1 = require("../src/app.module");
const venue_create_usecase_1 = require("../src/catalog/application/usecases/venue.create.usecase");
const artist_create_usecase_1 = require("../src/catalog/application/usecases/artist.create.usecase");
const event_create_usecase_1 = require("../src/catalog/application/usecases/event.create.usecase");
const ticket_aggregate_1 = require("../src/listing/domain/aggregates/ticket.aggregate");
const ticket_repo_1 = require("../src/listing/domain/repositories/ticket.repo");
const uuid_vo_1 = require("../src/shared/value-objects/uuid.vo");
const price_vo_1 = require("../src/shared/value-objects/price.vo");
const cqrs_1 = require("@nestjs/cqrs");
function generateSlug(text) {
    return text
        .toLowerCase()
        .trim()
        .replace(/[\s_]+/g, '-')
        .replace(/[^a-z0-9-]/g, '')
        .replace(/-+/g, '-')
        .replace(/^-+|-+$/g, '');
}
async function main() {
    console.log('🎫 Starting Melbourne Event Seeding...');
    const app = await core_1.NestFactory.createApplicationContext(app_module_1.AppModule);
    try {
        const createVenueUseCase = app.get(venue_create_usecase_1.CreateVenueUseCase);
        const createArtistUseCase = app.get(artist_create_usecase_1.CreateArtistUseCase);
        const createEventUseCase = app.get(event_create_usecase_1.CreateEventUseCase);
        const ticketRepository = app.get(ticket_repo_1.TICKET_REPOSITORY);
        const eventBus = app.get(cqrs_1.EventBus);
        console.log('🏛️ Creating venue in Melbourne, Australia...');
        const venueId = await createVenueUseCase.execute({
            name: 'Melbourne Cricket Ground',
            address: 'Brunton Avenue, Richmond',
            city: 'Melbourne',
            capacity: 100000,
            countryCode: 'AU',
        });
        console.log(`✅ Created venue: ${venueId}`);
        console.log('👨‍🎤 Creating artist...');
        const artistId = await createArtistUseCase.execute({
            name: 'The Melbourne Symphony Orchestra',
        });
        console.log(`✅ Created artist: ${artistId}`);
        console.log('🎵 Creating event...');
        const timestamp = new Date().toISOString().slice(0, 19).replace(/[-:T]/g, '');
        const eventTitle = `Melbourne Symphony Orchestra - Grand Concert ${timestamp}`;
        const eventId = await createEventUseCase.execute({
            title: eventTitle,
            startsAt: new Date('2025-12-15T19:30:00.000Z'),
            venueId: venueId,
            artistIds: [artistId],
        });
        console.log(`✅ Created event: ${eventId}`);
        console.log('🎫 Creating 100 tickets...');
        const sellerId = uuid_vo_1.Uuid.generate();
        const ticketTypes = ['General Admission', 'Premium', 'VIP', 'Orchestra', 'Balcony'];
        const basePrices = [85, 150, 250, 120, 95];
        const tickets = [];
        for (let i = 0; i < 100; i++) {
            const ticketTypeIndex = i % ticketTypes.length;
            const ticketType = ticketTypes[ticketTypeIndex];
            const basePrice = basePrices[ticketTypeIndex];
            const priceVariation = (Math.random() - 0.5) * 0.4;
            const faceValueAmount = Math.round(basePrice * (1 + priceVariation));
            const markupPercentage = 0.05 + Math.random() * 0.25;
            const listingPriceAmount = Math.round(faceValueAmount * (1 + markupPercentage));
            const ticketId = uuid_vo_1.Uuid.generate();
            const faceValue = price_vo_1.Price.create(faceValueAmount, 'AUD');
            const listingPrice = price_vo_1.Price.create(listingPriceAmount, 'AUD');
            const ticket = ticket_aggregate_1.TicketAggregate.create(ticketId, uuid_vo_1.Uuid.create(eventId), ticketType, faceValue, listingPrice, 'AUD', sellerId);
            ticket.list();
            await ticketRepository.save(ticket);
            tickets.push(ticket);
            const uncommittedEvents = ticket.getUncommittedEvents();
            for (const event of uncommittedEvents) {
                try {
                    await eventBus.publish(event);
                }
                catch (error) {
                    console.warn(`⚠️ Failed to publish event for ticket ${ticketId.value}:`, error.message);
                }
            }
            ticket.commit();
            if ((i + 1) % 20 === 0) {
                console.log(`  ✅ Created ${i + 1} tickets...`);
            }
        }
        console.log(`✅ Created ${tickets.length} tickets successfully!`);
        console.log('\n🎉 Melbourne Event Seeding Completed!');
        console.log(`📊 Summary:
  - Venue: Melbourne Cricket Ground (${venueId})
  - Artist: The Melbourne Symphony Orchestra (${artistId})
  - Event: ${eventTitle} (${eventId})
  - Tickets: ${tickets.length} tickets created and listed
  - Seller ID: ${sellerId.value}
  - Event Date: December 15, 2025 at 7:30 PM
  - Ticket Types: ${ticketTypes.join(', ')}
  - Price Range: AUD $${Math.min(...basePrices)} - $${Math.max(...basePrices)} (face value)`);
    }
    catch (error) {
        console.error('❌ Seeding failed:', error);
        process.exit(1);
    }
    finally {
        await app.close();
    }
}
main()
    .catch((e) => {
    console.error('❌ Script execution failed:', e);
    process.exit(1);
});
//# sourceMappingURL=seed-melbourne-event.js.map