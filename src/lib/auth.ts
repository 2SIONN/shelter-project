import { cookies } from 'next/headers';
import { prisma } from './db';

export async function getUserEmail() {
  const cookieStore = await cookies();
  return cookieStore.get('userEmail')?.value ?? null;
}

export async function requireAdmin() {
  const email = await getUserEmail();
  if (!email) return false;

  const whitelist = (process.env.ADMIN_EMAIL_WHITELIST ?? '')
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);

  if (whitelist.includes(email)) return true;

  const user = await prisma.user.findUnique({ where: { email } });
  return !!user && user.role === 'ADMIN';
}
