import { PrismaClient, EventType, RegistrationType } from '@prisma/client';
import * as bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  console.log('Starting seed...');

  // 1. Seed Super Admin
  const email = 'webmaster@bvrit.acm';
  const password = 'StrongPassword123';
  let admin = await prisma.admin.findUnique({ where: { email } });

  if (!admin) {
    const hash = await bcrypt.hash(password, 10);
    admin = await prisma.admin.create({
      data: {
        name: 'Webmaster',
        email: email,
        passwordHash: hash,
        role: 'SUPER_ADMIN',
      },
    });
    console.log('Super Admin created successfully!');
  } else {
    console.log('Super Admin already exists.');
  }

  // 2. Seed Events
  const eventsToSeed = [
    {
      title: 'Advanced NestJS Workshop',
      slug: 'advanced-nestjs-workshop',
      shortDescription: 'Deep dive into NestJS backend framework.',
      description: 'Learn about modules, controllers, services, guards, and interceptors in this comprehensive workshop.',
      type: EventType.WORKSHOP,
      startDate: new Date(new Date().getTime() + 7 * 24 * 60 * 60 * 1000), // 7 days from now
      endDate: new Date(new Date().getTime() + 8 * 24 * 60 * 60 * 1000), // 8 days from now
      registrationDeadline: new Date(new Date().getTime() + 6 * 24 * 60 * 60 * 1000), // 6 days from now
      registrationType: RegistrationType.SINGLE,
      venue: 'BVRIT Seminar Hall 1',
      isPublished: true,
      createdById: admin.id,
    },
    {
      title: 'BVRIT ACM Hackathon 2026',
      slug: 'bvrit-acm-hackathon-2026',
      shortDescription: '24-hour coding marathon to solve real-world problems.',
      description: 'Join us for a 24-hour hackathon. Form teams of 2-4 and build awesome projects. Great prizes to be won!',
      type: EventType.HACKATHON,
      startDate: new Date(new Date().getTime() + 30 * 24 * 60 * 60 * 1000), // 30 days from now
      endDate: new Date(new Date().getTime() + 31 * 24 * 60 * 60 * 1000), // 31 days from now
      registrationDeadline: new Date(new Date().getTime() + 25 * 24 * 60 * 60 * 1000), // 25 days from now
      registrationType: RegistrationType.TEAM,
      minTeamSize: 2,
      maxTeamSize: 4,
      venue: 'BVRIT Main Library',
      isPublished: true,
      createdById: admin.id,
    }
  ];

  for (const eventData of eventsToSeed) {
    const existingEvent = await prisma.event.findUnique({
      where: { slug: eventData.slug },
    });

    if (!existingEvent) {
      await prisma.event.create({
        data: eventData,
      });
      console.log(`Event '${eventData.title}' created successfully!`);
    } else {
      console.log(`Event '${eventData.title}' already exists.`);
    }
  }

  console.log('Seeding finished.');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
