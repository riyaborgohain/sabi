import fs from "node:fs";
import { PrismaClient } from "@prisma/client";

if (fs.existsSync(".env")) {
  process.loadEnvFile(".env");
}

const prisma = new PrismaClient();

async function verifyDatabase() {
  try {
    await prisma.$queryRaw`SELECT 1`;
    const userCount = await prisma.user.count();
    process.stdout.write(
      `Prisma DB connection verified (SELECT 1 ok, users=${userCount}).\n`,
    );
  } finally {
    await prisma.$disconnect();
  }
}

verifyDatabase().catch((error) => {
  const message =
    error instanceof Error ? error.message : "Unknown database error";
  process.stderr.write(`Prisma DB check failed: ${message}\n`);
  process.exit(1);
});
