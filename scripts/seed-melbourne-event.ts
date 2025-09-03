import { NestFactory } from '@nestjs/core';
import { AppModule } from '../src/app.module';
import { CreateVenueUseCase } from '../src/catalog/application/usecases/venue.create.usecase';
import { CreateArtistUseCase } from '../src/catalog/application/usecases/artist.create.usecase';
import { CreateEventUseCase } from '../src/catalog/application/usecases/event.create.usecase';
import { TicketAggregate } from '../src/listing/domain/aggregates/ticket.aggregate';
import { TicketRepository, TICKET_REPOSITORY } from '../src/listing/domain/repositories/ticket.repo';
import { Uuid } from '../src/shared/value-objects/uuid.vo';
import { Price } from '../src/shared/value-objects/price.vo';
import { EventBus } from '@nestjs/cqrs';

// Simple slug generation function
function generateSlug(text: string): string {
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
  
  // Bootstrap the NestJS application
  const app = await NestFactory.createApplicationContext(AppModule);
  
  try {
    // Get required services
    const createVenueUseCase = app.get(CreateVenueUseCase);
    const createArtistUseCase = app.get(CreateArtistUseCase);
    const createEventUseCase = app.get(CreateEventUseCase);
    const ticketRepository = app.get<TicketRepository>(TICKET_REPOSITORY);
    const eventBus = app.get(EventBus);

    // 1. Create a venue in Melbourne, Australia
    console.log('🏛️ Creating venue in Melbourne, Australia...');
    const venueId = await createVenueUseCase.execute({
      name: 'Melbourne Cricket Ground',
      address: 'Brunton Avenue, Richmond',
      city: 'Melbourne',
      capacity: 100000,
      countryCode: 'AU',
    });
    console.log(`✅ Created venue: ${venueId}`);

    // 2. Create an artist for the event
    console.log('👨‍🎤 Creating artist...');
    const artistId = await createArtistUseCase.execute({
      name: 'The Melbourne Symphony Orchestra',
    });
    console.log(`✅ Created artist: ${artistId}`);

    // 3. Create an event
    console.log('🎵 Creating event...');
    const timestamp = new Date().toISOString().slice(0, 19).replace(/[-:T]/g, '');
    const eventTitle = `Melbourne Symphony Orchestra - Grand Concert ${timestamp}`;
    const eventId = await createEventUseCase.execute({
      title: eventTitle,
      startsAt: new Date('2025-12-15T19:30:00.000Z'), // 7:30 PM on Dec 15, 2025
      venueId: venueId,
      artistIds: [artistId],
    });
    console.log(`✅ Created event: ${eventId}`);

    // 4. Create 100 tickets for the event
    console.log('🎫 Creating 100 tickets...');
    const sellerId = Uuid.generate(); // Generate a seller ID for all tickets
    const ticketTypes = ['General Admission', 'Premium', 'VIP', 'Orchestra', 'Balcony'];
    const basePrices = [85, 150, 250, 120, 95]; // Base prices in AUD
    
    const tickets: TicketAggregate[] = [];
    
    for (let i = 0; i < 100; i++) {
      const ticketTypeIndex = i % ticketTypes.length;
      const ticketType = ticketTypes[ticketTypeIndex];
      const basePrice = basePrices[ticketTypeIndex];
      
      // Add some price variation (±20%)
      const priceVariation = (Math.random() - 0.5) * 0.4; // -0.2 to +0.2
      const faceValueAmount = Math.round(basePrice * (1 + priceVariation));
      
      // Listing price with markup (5-30% above face value)
      const markupPercentage = 0.05 + Math.random() * 0.25; // 5% to 30%
      const listingPriceAmount = Math.round(faceValueAmount * (1 + markupPercentage));
      
      const ticketId = Uuid.generate();
      const faceValue = Price.create(faceValueAmount, 'AUD');
      const listingPrice = Price.create(listingPriceAmount, 'AUD');
      
      // Create ticket aggregate
      const ticket = TicketAggregate.create(
        ticketId,
        Uuid.create(eventId),
        ticketType,
        faceValue,
        listingPrice,
        'AUD',
        sellerId,
      );
      
      // List the ticket (this will trigger TicketListedEvent)
      ticket.list();
      
      // Save ticket to database
      await ticketRepository.save(ticket);
      
      tickets.push(ticket);
      
      // Publish domain events for this ticket
      const uncommittedEvents = ticket.getUncommittedEvents();
      for (const event of uncommittedEvents) {
        try {
          await eventBus.publish(event);
        } catch (error) {
          console.warn(`⚠️ Failed to publish event for ticket ${ticketId.value}:`, error.message);
        }
      }
      ticket.commit();
      
      if ((i + 1) % 20 === 0) {
        console.log(`  ✅ Created ${i + 1} tickets...`);
      }
    }
    
    console.log(`✅ Created ${tickets.length} tickets successfully!`);
    
    // Summary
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

  } catch (error) {
    console.error('❌ Seeding failed:', error);
    process.exit(1);
  } finally {
    await app.close();
  }
}

main()
  .catch((e) => {
    console.error('❌ Script execution failed:', e);
    process.exit(1);
  });
