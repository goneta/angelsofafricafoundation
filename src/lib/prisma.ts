import { PrismaClient } from "@prisma/client";
import { PrismaLibSql } from "@prisma/adapter-libsql";

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

function resolveDatabaseUrl() {
  const configuredUrl = process.env.DATABASE_URL?.trim();

  if (!configuredUrl) {
    return "file:./dev.db";
  }

  const isLibSqlUrl = /^(file:|libsql:|https?:)/i.test(configuredUrl);

  if (isLibSqlUrl) {
    return configuredUrl;
  }

  if (process.env.NODE_ENV !== "production") {
    console.warn(
      `Unsupported DATABASE_URL for sqlite/libsql in development: ${configuredUrl}. Falling back to file:./dev.db.`
    );
    return "file:./dev.db";
  }

  throw new Error("DATABASE_URL must use file:, libsql:, http:, or https: for this project.");
}

function createPrismaClient() {
  const url = resolveDatabaseUrl();
  const adapter = new PrismaLibSql({ url });

  return new PrismaClient({
    adapter,
    log: process.env.NODE_ENV === "development" ? ["error"] : [],
  });
}

function getPrismaClient() {
  if (globalForPrisma.prisma) {
    return globalForPrisma.prisma;
  }

  const client = createPrismaClient();

  if (process.env.NODE_ENV !== "production") {
    globalForPrisma.prisma = client;
  }

  return client;
}

export const prisma = new Proxy({} as PrismaClient, {
  get(_target, prop, receiver) {
    const client = getPrismaClient();
    return Reflect.get(client as unknown as object, prop, receiver);
  },
});
