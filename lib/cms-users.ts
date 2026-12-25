import "server-only";
import { DatabaseSync, type SQLInputValue } from "node:sqlite";
import type { ResultSetHeader, RowDataPacket } from "mysql2/promise";
import type { CmsRole } from "./cms-roles";
import { newsPool } from "./news-mysql";

export type CmsUser = {
  id: string; email: string; name: string; role: CmsRole; active: number;
  version: number; failures: number; locked_until: number; password_hash: string;
};
export type CmsIdentity = Pick<CmsUser, "id" | "email" | "name" | "role" | "active">;

const userFields = "id, email, name, role, active";
function localPath() {
  return process.env.VERCEL ? undefined : process.env.CMS_LOCAL_DB;
}

export function cmsAccountsConfigured() {
  return Boolean(process.env.MYSQL_DATABASE_URL || localPath());
}

function local<T>(run: (db: DatabaseSync) => T): T {
  const path = localPath();
  if (!path) throw new Error("CMS account storage is unavailable");
  const db = new DatabaseSync(path);
  try {
    db.exec(`PRAGMA busy_timeout = 3000;
      CREATE TABLE IF NOT EXISTS ssst_cms_users (
        id TEXT PRIMARY KEY, email TEXT NOT NULL UNIQUE, name TEXT NOT NULL, role TEXT NOT NULL,
        password_hash TEXT NOT NULL, active INTEGER NOT NULL DEFAULT 1, version INTEGER NOT NULL DEFAULT 1,
        failures INTEGER NOT NULL DEFAULT 0, locked_until INTEGER NOT NULL DEFAULT 0
      );
      CREATE TABLE IF NOT EXISTS ssst_cms_sessions (
        token_hash TEXT PRIMARY KEY, user_id TEXT NOT NULL REFERENCES ssst_cms_users(id),
        user_version INTEGER NOT NULL, expires INTEGER NOT NULL
      )`);
    return run(db);
  } finally {
    db.close();
  }
}

async function select<T>(sql: string, values: SQLInputValue[] = []) {
  const pool = newsPool();
  if (!pool) return local(db => db.prepare(sql).all(...values) as T[]);
  const [rows] = await pool.execute<RowDataPacket[]>(sql, values);
  return rows as T[];
}

async function mutate(sql: string, values: SQLInputValue[]) {
  const pool = newsPool();
  if (!pool) return local(db => db.prepare(sql).run(...values).changes === 1);
  const [result] = await pool.execute<ResultSetHeader>(sql, values);
  return result.affectedRows === 1;
}

export const findCmsUser = async (email: string) =>
  (await select<CmsUser>("SELECT * FROM ssst_cms_users WHERE email = ?", [email]))[0];

export const findCmsUserById = async (id: string) =>
  (await select<CmsUser>("SELECT * FROM ssst_cms_users WHERE id = ?", [id]))[0];

export const listCmsUsers = () =>
  select<CmsIdentity>(`SELECT ${userFields} FROM ssst_cms_users ORDER BY name, email`);

export async function addCmsUser(id: string, email: string, name: string, role: CmsRole, hash: string) {
  try {
    return await mutate("INSERT INTO ssst_cms_users (id, email, name, role, password_hash) VALUES (?, ?, ?, ?, ?)",
      [id, email, name, role, hash]);
  } catch (error) {
    const { code, errcode } = error as { code?: string; errcode?: number };
    if (code === "ER_DUP_ENTRY" || errcode === 1555 || errcode === 2067) return false;
    throw error;
  }
}

export function updateCmsMember(user: CmsUser, role: CmsRole, active: boolean, hash?: string) {
  return mutate(
    `UPDATE ssst_cms_users SET role = ?, active = ?, version = version + 1,
      password_hash = COALESCE(?, password_hash), failures = 0, locked_until = 0 WHERE id = ? AND version = ? AND role <> 'owner'`,
    [role, Number(active), hash ?? null, user.id, user.version],
  );
}

export function updateCmsPassword(user: CmsUser, hash: string) {
  return mutate(
    "UPDATE ssst_cms_users SET password_hash = ?, version = version + 1 WHERE id = ? AND version = ? AND active = 1",
    [hash, user.id, user.version],
  );
}

export function recordLoginFailure(user: CmsUser) {
  const now = Date.now();
  return mutate(`UPDATE ssst_cms_users SET
    locked_until = CASE WHEN failures >= 4 THEN ? ELSE 0 END,
    failures = CASE WHEN failures >= 4 THEN 0 ELSE failures + 1 END
    WHERE id = ? AND version = ? AND locked_until <= ?`, [now + 15 * 60 * 1000, user.id, user.version, now]);
}

export async function createCmsSession(tokenHash: string, user: CmsUser, expires: number) {
  await mutate("DELETE FROM ssst_cms_sessions WHERE expires <= ?", [Date.now()]);
  await mutate("UPDATE ssst_cms_users SET failures = 0, locked_until = 0 WHERE id = ? AND version = ?", [user.id, user.version]);
  return mutate("INSERT INTO ssst_cms_sessions (token_hash, user_id, user_version, expires) VALUES (?, ?, ?, ?)",
    [tokenHash, user.id, user.version, expires]);
}

export async function sessionIdentity(tokenHash: string) {
  const rows = await select<CmsIdentity>(`SELECT u.id, u.email, u.name, u.role, u.active
    FROM ssst_cms_sessions s JOIN ssst_cms_users u ON u.id = s.user_id
    WHERE s.token_hash = ? AND s.expires > ? AND u.active = 1 AND u.version = s.user_version`, [tokenHash, Date.now()]);
  return rows[0];
}

export function deleteCmsSession(tokenHash: string) {
  return mutate("DELETE FROM ssst_cms_sessions WHERE token_hash = ?", [tokenHash]);
}
