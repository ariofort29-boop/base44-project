import { Pool } from 'pg';

const connectionString =
  process.env.DATABASE_URL || 'postgres://omega:omega_local_dev@db:5432/omega';

const globalForDb = globalThis;

export const pool =
  globalForDb.__omegaPool ||
  new Pool({ connectionString, max: 10, idleTimeoutMillis: 30000 });

if (process.env.NODE_ENV !== 'production') globalForDb.__omegaPool = pool;

export async function q(text, params = []) {
  const res = await pool.query(text, params);
  return res.rows;
}

export async function one(text, params = []) {
  const rows = await q(text, params);
  return rows[0] || null;
}
