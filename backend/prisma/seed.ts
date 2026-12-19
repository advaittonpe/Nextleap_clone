
import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../src/generated/prisma/client.js";

const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL!,
});

const prisma = new PrismaClient({ adapter });

const ebooks = [
  {
    title: "Data Analytics",
    slug: "data-analytics",
    description: "Learn data analysis, visualization, SQL and business intelligence.",
  },
  {
    title: "Cyber Security",
    slug: "cyber-security",
    description: "Explore cybersecurity fundamentals, threats and security practices.",
  },
  {
    title: "Data Science",
    slug: "data-science",
    description: "Learn data science, statistics, machine learning and predictive analytics.",
  },
  {
    title: "Generative AI",
    slug: "generative-ai",
    description: "Explore generative AI, large language models and practical AI applications.",
  },
];

async function main() {
  for (const ebook of ebooks) {
    await prisma.ebook.upsert({
      where: { slug: ebook.slug },
      update: {
        title: ebook.title,
        description: ebook.description,
      },
      create: ebook,
    });
  }

  console.log("Four e-books seeded successfully!");
}

main()
  .catch((error) => {
    console.error("Seeding failed:", error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
