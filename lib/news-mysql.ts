import "server-only";
import { randomUUID } from "node:crypto";
import { createPool, type Pool, type ResultSetHeader, type RowDataPacket } from "mysql2/promise";

let pool: Pool | undefined;

export function newsPool() {
  if (pool) return pool;
  const connection = process.env.MYSQL_DATABASE_URL;
  if (!connection) return undefined;

  const url = new URL(connection);
  const database = decodeURIComponent(url.pathname.slice(1));
  if (url.protocol !== "mysql:" || !url.hostname || !url.username || !url.password || !database) {
    throw new Error("Invalid CMS MySQL configuration");
  }
  const ca = process.env.MYSQL_CA_PEM;
  pool = createPool({
    host: url.hostname,
    port: url.port ? Number(url.port) : 3306,
    user: decodeURIComponent(url.username),
    password: decodeURIComponent(url.password),
    database,
    charset: "utf8mb4",
    connectTimeout: 5000,
    connectionLimit: 3,
    queueLimit: 20,
    ssl: { minVersion: "TLSv1.2", rejectUnauthorized: true, verifyIdentity: true, ...(ca ? { ca } : {}) },
  });
  return pool;
}

interface NewsRow extends RowDataPacket {
  revision: string;
  content: string;
}

export async function readMySqlNews() {
  const database = newsPool();
  if (!database) return undefined;
  const [rows] = await database.execute<NewsRow[]>(
    "SELECT revision, CAST(content AS CHAR CHARACTER SET utf8mb4) AS content FROM ssst_cms_news WHERE id = 1",
  );
  return rows[0];
}

export async function writeMySqlNews(content: string, revision: string) {
  const database = newsPool();
  if (!database) throw new Error("CMS MySQL storage has not been configured");
  try {
    const [result] = revision
      ? await database.execute<ResultSetHeader>(
        "UPDATE ssst_cms_news SET revision = ?, content = ? WHERE id = 1 AND revision = ?",
        [randomUUID(), content, revision],
      )
      : await database.execute<ResultSetHeader>(
        "INSERT INTO ssst_cms_news (id, revision, content) VALUES (1, ?, ?)",
        [randomUUID(), content],
      );
    return result.affectedRows === 1;
  } catch (error) {
    if (!revision && (error as NodeJS.ErrnoException)?.code === "ER_DUP_ENTRY") return false;
    throw error;
  }
}
