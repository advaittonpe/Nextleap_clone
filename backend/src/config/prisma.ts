
import "dotenv/config";

import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../generated/prisma/client.js";

const databaseUrl = process.env.DATABASE_URL;

if (!databaseUrl) {
  throw new Error("DATABASE_URL is missing. Check backend/.env");
}

const parsedUrl = new URL(databaseUrl);

console.log("Database configuration:", {
  host: parsedUrl.hostname,
  database: parsedUrl.pathname.slice(1),
  username: parsedUrl.username,
  passwordAvailable: Boolean(parsedUrl.password),
});

const adapter = new PrismaPg({
  connectionString: databaseUrl,
});

const prisma = new PrismaClient({ adapter });

export default prisma;
