import { subDays } from "date-fns";
import { prisma } from "../lib/prisma";
import { env } from "../lib/env";

async function main() {
  const threshold = subDays(new Date(), env.RETENTION_DAYS_INCOMPLETE);
  const result = await prisma.membershipApplication.deleteMany({
    where: {
      createdAt: { lt: threshold },
      status: { in: ["PENDING", "CHECKOUT_PENDING"] }
    }
  });
  console.log(`Deleted ${result.count} incomplete applications.`);
}

main().finally(async () => {
  await prisma.$disconnect();
});
