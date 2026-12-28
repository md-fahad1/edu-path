import 'dotenv/config';
import { PrismaPg } from '@prisma/adapter-pg';
import * as bcrypt from 'bcrypt';
import { PrismaClient } from '../src/generated/prisma/client';

const USERNAME = 'admin';
const PASSWORD = 'Admin111';

const prisma = new PrismaClient({ adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL }) });

async function main() {
  // login-e '@' na thakle phone column-e khoje, tai username phone-e rakha hocche
  const data = {
    phone: USERNAME,
    passwordHash: await bcrypt.hash(PASSWORD, 11),
    role: 'ADMIN' as const,
    isActive: true,
  };

  const old = await prisma.user.findFirst({ where: { OR: [{ phone: USERNAME }, { email: USERNAME }] } });

  if (old) {
    await prisma.user.update({ where: { id: old.id }, data });
    await prisma.refreshToken.deleteMany({ where: { userId: old.id } });
  } else {
    await prisma.user.create({ data: { name: 'Super Admin', ...data } });
  }

  console.log(`Admin ready -> username: ${USERNAME}  password: ${PASSWORD}`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exitCode = 1;
  })
  .finally(() => prisma.$disconnect());