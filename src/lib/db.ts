import { PrismaClient } from "@prisma/client";
import { PrismaMariaDb } from "@prisma/adapter-mariadb";
import { PrismaTiDBCloud } from "@tidbcloud/prisma-adapter";

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
  adapter: PrismaMariaDb | undefined;
};

let prisma: PrismaClient;

const databaseUrl = process.env.DATABASE_URL;

if (!databaseUrl) {
  throw new Error("DATABASE_URL is not set in environment variables.");
}

// Detect if we should use TiDB (e.g. database host contains tidbcloud.com, or VERCEL env is set)
const useTiDB = process.env.VERCEL === "1" || databaseUrl.includes("tidbcloud.com") || process.env.USE_TIDB === "true";

if (useTiDB) {
  const adapter = new PrismaTiDBCloud({ url: databaseUrl });
  prisma = new PrismaClient({ adapter });
} else {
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
}

export { prisma };
export default prisma;
