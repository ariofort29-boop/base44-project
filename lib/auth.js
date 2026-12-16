import crypto from 'node:crypto';
import { cookies } from 'next/headers';
import { one, q } from './db';

const COOKIE = 'omega_session';
const MAX_AGE = 60 * 60 * 24 * 30;

export function hashPassword(password) {
  const salt = crypto.randomBytes(16).toString('hex');
  const key = crypto.scryptSync(password, salt, 64).toString('hex');
  return `scrypt$${salt}$${key}`;
}

export function verifyPassword(password, stored) {
  if (!stored || !stored.startsWith('scrypt$')) return false;
  const [, salt, key] = stored.split('$');
  const candidate = crypto.scryptSync(password, salt, 64);
  const expected = Buffer.from(key, 'hex');
  if (candidate.length !== expected.length) return false;
  return crypto.timingSafeEqual(candidate, expected);
}

export async function createSession(userId) {
  const id = crypto.randomBytes(32).toString('hex');
  const expires = new Date(Date.now() + MAX_AGE * 1000);
  await q('INSERT INTO sessions (id, user_id, expires_at) VALUES ($1, $2, $3)', [
    id,
    userId,
    expires,
  ]);
  const jar = await cookies();
  jar.set(COOKIE, id, {
    httpOnly: true,
    sameSite: 'lax',
    path: '/',
    maxAge: MAX_AGE,
    secure: process.env.NODE_ENV === 'production',
  });
  return id;
}

export async function destroySession() {
  const jar = await cookies();
  const id = jar.get(COOKIE)?.value;
  if (id) await q('DELETE FROM sessions WHERE id = $1', [id]);
  jar.delete(COOKIE);
}

export async function getCurrentUser() {
  const jar = await cookies();
  const id = jar.get(COOKIE)?.value;
  if (!id) return null;
  const user = await one(
    `SELECT u.id, u.username, u.email, u.display_name, u.avatar_url, u.role,
            u.player_uid, u.bio, u.discord, u.created_at
       FROM sessions s JOIN users u ON u.id = s.user_id
      WHERE s.id = $1 AND s.expires_at > now()`,
    [id]
  );
  return user;
}

export async function requireUser() {
  const user = await getCurrentUser();
  if (!user) throw Object.assign(new Error('unauthorized'), { status: 401 });
  return user;
}

export async function requireAdmin() {
  const user = await requireUser();
  if (user.role !== 'admin' && user.role !== 'staff') {
    throw Object.assign(new Error('forbidden'), { status: 403 });
  }
  return user;
}

export function isAdmin(user) {
  return !!user && (user.role === 'admin' || user.role === 'staff');
}
