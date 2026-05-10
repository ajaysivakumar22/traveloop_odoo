// prisma/seed.js
// Sample data for local development.
// Run with: npm run db:seed
// Clears existing data first, then inserts fresh fixtures.

import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Seeding database...");

  // Clean slate
  await prisma.tripNote.deleteMany();
  await prisma.packingItem.deleteMany();
  await prisma.budgetItem.deleteMany();
  await prisma.activity.deleteMany();
  await prisma.day.deleteMany();
  await prisma.city.deleteMany();
  await prisma.trip.deleteMany();
  await prisma.refreshToken.deleteMany();
  await prisma.user.deleteMany();

  // ── Demo user ──────────────────────────────────────────────────────────────
  const passwordHash = await bcrypt.hash("password123", 12);

  const user = await prisma.user.create({
    data: {
      name: "Alex Traveler",
      email: "demo@traveloop.app",
      passwordHash,
    },
  });

  console.log(`✅ Created user: ${user.email}`);

  // ── Demo trip ──────────────────────────────────────────────────────────────
  const trip = await prisma.trip.create({
    data: {
      title: "Europe Summer 2025",
      description: "A 3-week adventure across Western Europe",
      startDate: new Date("2025-07-01"),
      endDate: new Date("2025-07-21"),
      currency: "EUR",
      totalBudget: 3000,
      status: "PLANNING",
      userId: user.id,
      cities: {
        create: [
          {
            name: "Paris",
            country: "France",
            order: 0,
            startDate: new Date("2025-07-01"),
            endDate: new Date("2025-07-07"),
            days: {
              create: [
                {
                  date: new Date("2025-07-01"),
                  activities: {
                    create: [
                      {
                        title: "Arrive at CDG Airport",
                        category: "TRANSPORT",
                        order: 0,
                        startTime: "14:00",
                      },
                      {
                        title: "Check in to hotel",
                        category: "ACCOMMODATION",
                        order: 1,
                        startTime: "16:00",
                      },
                    ],
                  },
                },
                {
                  date: new Date("2025-07-02"),
                  activities: {
                    create: [
                      {
                        title: "Visit Eiffel Tower",
                        location: "Champ de Mars, Paris",
                        category: "SIGHTSEEING",
                        order: 0,
                        startTime: "10:00",
                        endTime: "12:00",
                        cost: 30,
                      },
                      {
                        title: "Lunch at Café de Flore",
                        category: "FOOD",
                        order: 1,
                        startTime: "12:30",
                        cost: 45,
                      },
                    ],
                  },
                },
              ],
            },
          },
          {
            name: "Barcelona",
            country: "Spain",
            order: 1,
            startDate: new Date("2025-07-08"),
            endDate: new Date("2025-07-14"),
            days: {
              create: [
                {
                  date: new Date("2025-07-08"),
                  activities: {
                    create: [
                      {
                        title: "Train Paris → Barcelona",
                        category: "TRANSPORT",
                        order: 0,
                        startTime: "09:00",
                        endTime: "14:00",
                        cost: 120,
                      },
                    ],
                  },
                },
              ],
            },
          },
        ],
      },
      budgetItems: {
        create: [
          { label: "Flights", amount: 450, category: "FLIGHTS" },
          { label: "Paris Hotel (7 nights)", amount: 700, category: "ACCOMMODATION" },
          { label: "Barcelona Hotel (7 nights)", amount: 630, category: "ACCOMMODATION" },
          { label: "Food budget", amount: 500, category: "FOOD" },
          { label: "Train passes", amount: 200, category: "TRANSPORT" },
        ],
      },
      packingItems: {
        create: [
          { label: "Passport", category: "DOCUMENTS", order: 0 },
          { label: "Travel adapter", category: "ELECTRONICS", order: 1 },
          { label: "Sunscreen", category: "HEALTH", order: 2 },
          { label: "Walking shoes", category: "CLOTHING", order: 3 },
          { label: "Phone charger", category: "ELECTRONICS", order: 4 },
        ],
      },
      notes: {
        create: [
          {
            title: "Visa Requirements",
            content:
              "No visa required for EU countries with Indian passport (up to 90 days). Check Schengen rules.",
          },
          {
            title: "Accommodation Notes",
            content:
              "Paris: Hotel Le Marais — confirmed. Barcelona: AirBnB near La Rambla — pending confirmation.",
          },
        ],
      },
    },
  });

  console.log(`✅ Created trip: "${trip.title}"`);
  console.log("\n🎉 Seed complete!");
  console.log("   Email:    demo@traveloop.app");
  console.log("   Password: password123");
}

main()
  .catch((e) => {
    console.error("❌ Seed failed:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
