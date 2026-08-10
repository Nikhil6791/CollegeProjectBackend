import dotenv from 'dotenv';
dotenv.config();
import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  const hashed = await bcrypt.hash('Admin@123', 10);
  await prisma.user.upsert({
    where: { email: 'admin@college.local' },
    update: {},
    create: {
      name: 'Admin',
      email: 'admin@college.local',
      password: hashed,
      role: 'ADMIN',
    },
  });
  console.log('Seeded admin user');
}

main()
  .catch((e) => { console.error(e); process.exit(1); })
  .finally(() => prisma.$disconnect());
