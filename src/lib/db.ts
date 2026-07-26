import { PrismaClient } from "@prisma/client";
import { PrismaMariaDb } from "@prisma/adapter-mariadb";

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
  adapter: PrismaMariaDb | undefined;
};

let prisma: PrismaClient;

const databaseUrl = process.env.DATABASE_URL;

if (!databaseUrl) {
  throw new Error("DATABASE_URL is not set in environment variables.");
}

if (process.env.NODE_ENV === "production") {
  const adapter = new PrismaMariaDb(databaseUrl);
  prisma = new PrismaClient({ adapter });
} else {
  if (!globalForPrisma.adapter) {
    globalForPrisma.adapter = new PrismaMariaDb(databaseUrl);
  }
  if (!globalForPrisma.prisma) {
    globalForPrisma.prisma = new PrismaClient({ adapter: globalForPrisma.adapter });
  }
  prisma = globalForPrisma.prisma;
}

export { prisma };
export default prisma;
