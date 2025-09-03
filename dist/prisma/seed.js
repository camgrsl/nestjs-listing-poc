"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const client_1 = require("@prisma/client");
const faker_1 = require("@faker-js/faker");
function generateSlug(text) {
    return text
        .toLowerCase()
        .trim()
        .replace(/[\s_]+/g, '-')
        .replace(/[^a-z0-9-]/g, '')
        .replace(/-+/g, '-')
        .replace(/^-+|-+$/g, '');
}
const prisma = new client_1.PrismaClient();
async function main() {
    console.log('🌱 Starting database seeding...');
    console.log('🧹 Clearing existing data...');
    await prisma.artistEvent.deleteMany();
    await prisma.event.deleteMany();
    await prisma.artist.deleteMany();
    await prisma.venue.deleteMany();
    console.log('👨‍🎤 Creating 1000 artists...');
    const artistPromises = Array.from({ length: 1000 }, (_, i) => {
        return prisma.artist.create({
            data: {
                name: faker_1.faker.person.fullName(),
                description: faker_1.faker.lorem.paragraph(),
            },
        });
    });
    const artists = await Promise.all(artistPromises);
    console.log(`✅ Created ${artists.length} artists`);
    console.log('🏛️ Creating 100 venues...');
    const venuePromises = Array.from({ length: 100 }, (_, i) => {
        return prisma.venue.create({
            data: {
                name: `${faker_1.faker.company.name()} ${faker_1.faker.helpers.arrayElement(['Arena', 'Theater', 'Hall', 'Stadium', 'Center', 'Auditorium'])}`,
                address: faker_1.faker.location.streetAddress(),
                city: faker_1.faker.location.city(),
                country_code: faker_1.faker.location.countryCode('alpha-2'),
                capacity: faker_1.faker.number.int({ min: 100, max: 50000 }),
                description: faker_1.faker.lorem.paragraph(),
            },
        });
    });
    const venues = await Promise.all(venuePromises);
    console.log(`✅ Created ${venues.length} venues`);
    console.log('🎵 Creating 1000 events...');
    const eventPromises = Array.from({ length: 1000 }, (_, i) => {
        const randomVenue = venues[Math.floor(Math.random() * venues.length)];
        const startDate = faker_1.faker.date.future();
        const endDate = new Date(startDate);
        endDate.setHours(startDate.getHours() + faker_1.faker.number.int({ min: 2, max: 6 }));
        const title = `${faker_1.faker.music.songName()} ${faker_1.faker.helpers.arrayElement(['Concert', 'Live', 'Tour', 'Festival', 'Show'])}`;
        const baseSlug = generateSlug(title);
        const slug = `${baseSlug}-${faker_1.faker.string.alphanumeric(6).toLowerCase()}`;
        return prisma.event.create({
            data: {
                title,
                slug,
                description: faker_1.faker.lorem.paragraph(),
                starts_at: startDate,
                end_date: endDate,
                venue_id: randomVenue.id,
            },
        });
    });
    const events = await Promise.all(eventPromises);
    console.log(`✅ Created ${events.length} events`);
    console.log('🎭 Creating artist-event relationships...');
    const artistEventPromises = [];
    for (const event of events) {
        const randomArtists = faker_1.faker.helpers.arrayElements(artists, { min: 1, max: 3 });
        for (let i = 0; i < randomArtists.length; i++) {
            const artist = randomArtists[i];
            const role = i === 0 ? 'headliner' : 'support';
            artistEventPromises.push(prisma.artistEvent.create({
                data: {
                    artist_id: artist.id,
                    event_id: event.id,
                    role: role,
                },
            }));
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
//# sourceMappingURL=seed.js.map