import { PrismaClient } from '@prisma/client';
import { faker } from '@faker-js/faker';

// Simple slug generation function for seeding
function generateSlug(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[\s_]+/g, '-')
    .replace(/[^a-z0-9-]/g, '')
    .replace(/-+/g, '-')
    .replace(/^-+|-+$/g, '');
}

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Starting database seeding...');
  
  // Clear existing data (optional - remove if you want to keep existing data)
  console.log('🧹 Clearing existing data...');
  await prisma.artistEvent.deleteMany();
  await prisma.event.deleteMany();
  await prisma.artist.deleteMany();
  await prisma.venue.deleteMany();

  // Create 1000 artists
  console.log('👨‍🎤 Creating 1000 artists...');
  const artistPromises = Array.from({ length: 1000 }, (_, i) => {
    return prisma.artist.create({
      data: {
        name: faker.person.fullName(),
        description: faker.lorem.paragraph(),
      },
    });
  });

  const artists = await Promise.all(artistPromises);
  console.log(`✅ Created ${artists.length} artists`);

  // Create 100 venues
  console.log('🏛️ Creating 100 venues...');
  const venuePromises = Array.from({ length: 100 }, (_, i) => {
    return prisma.venue.create({
      data: {
        name: `${faker.company.name()} ${faker.helpers.arrayElement(['Arena', 'Theater', 'Hall', 'Stadium', 'Center', 'Auditorium'])}`,
        address: faker.location.streetAddress(),
        city: faker.location.city(),
        country_code: faker.location.countryCode('alpha-2'),
        capacity: faker.number.int({ min: 100, max: 50000 }),
        description: faker.lorem.paragraph(),
      },
    });
  });

  const venues = await Promise.all(venuePromises);
  console.log(`✅ Created ${venues.length} venues`);

  // Create 1000 events
  console.log('🎵 Creating 1000 events...');
  const eventPromises = Array.from({ length: 1000 }, (_, i) => {
    const randomVenue = venues[Math.floor(Math.random() * venues.length)];

    const startDate = faker.date.future();
    const endDate = new Date(startDate);
    endDate.setHours(startDate.getHours() + faker.number.int({ min: 2, max: 6 }));

    const title = `${faker.music.songName()} ${faker.helpers.arrayElement(['Concert', 'Live', 'Tour', 'Festival', 'Show'])}`;
    const baseSlug = generateSlug(title);
    // Add a random suffix to ensure uniqueness during seeding
    const slug = `${baseSlug}-${faker.string.alphanumeric(6).toLowerCase()}`;

    return prisma.event.create({
      data: {
        title,
        slug,
        description: faker.lorem.paragraph(),
        starts_at: startDate,
        end_date: endDate,
        venue_id: randomVenue.id,
      },
    });
  });

  const events = await Promise.all(eventPromises);
  console.log(`✅ Created ${events.length} events`);

  // Create artist-event relationships
  console.log('🎭 Creating artist-event relationships...');
  const artistEventPromises: Promise<any>[] = [];
  
  for (const event of events) {
    // Get 1-3 random artists for each event
    const randomArtists = faker.helpers.arrayElements(artists, { min: 1, max: 3 });
    
    for (let i = 0; i < randomArtists.length; i++) {
      const artist = randomArtists[i];
      const role = i === 0 ? 'headliner' : 'support'; // First artist is headliner, others are support
      
      artistEventPromises.push(
        prisma.artistEvent.create({
          data: {
            artist_id: artist.id,
            event_id: event.id,
            role: role,
          },
        })
      );
    }
  }

  const artistEvents = await Promise.all(artistEventPromises);
  console.log(`✅ Created ${artistEvents.length} artist-event relationships`);

  console.log('🎉 Seeding completed successfully!');
  console.log(`📊 Summary:
  - Artists: ${artists.length}
  - Venues: ${venues.length}  
  - Events: ${events.length}
  - Artist-Event relationships: ${artistEvents.length}`);
}

main()
  .catch((e) => {
    console.error('❌ Seeding failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
