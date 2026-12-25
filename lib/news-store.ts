import "server-only";
import { cache } from "react";
import { azureError, azureNewsContainer } from "./news-azure";
import { readMySqlNews, writeMySqlNews } from "./news-mysql";
import { DatabaseSync } from "node:sqlite";
import { randomUUID } from "node:crypto";
import { hospitalNews, type HospitalNewsItem } from "./news";

export type ManagedNews = HospitalNewsItem & { published: boolean; lastEditedBy?: string };
type Snapshot = { items: ManagedNews[]; revision: string };
const blobPath = "hospital-news/cms.json";

const initial = (): Snapshot => ({
  items: hospitalNews.map(item => ({ ...item, published: true })),
  revision: "",
});

function localPath() {
  return process.env.VERCEL ? undefined : process.env.CMS_LOCAL_DB;
}

export function newsStorageConfigured() {
  return Boolean(process.env.MYSQL_DATABASE_URL || localPath());
}

function localDatabase(path: string) {
  const db = new DatabaseSync(path);
  db.exec("PRAGMA busy_timeout = 3000; CREATE TABLE IF NOT EXISTS news (id INTEGER PRIMARY KEY, revision TEXT NOT NULL, content TEXT NOT NULL)");
  return db;
}

async function readLegacyBlob(): Promise<Snapshot> {
  const container = azureNewsContainer();
  if (!container) return initial();
  try {
    const result = await container.getBlobClient(blobPath).download();
    if (!result.readableStreamBody) throw new Error("Azure returned an incomplete news record");
    const chunks: Buffer[] = [];
    for await (const chunk of result.readableStreamBody) chunks.push(Buffer.from(chunk));
    return { items: JSON.parse(Buffer.concat(chunks).toString("utf8")), revision: "" };
  } catch (error) {
    if (azureError(error, 404, "BlobNotFound")) return initial();
    throw error;
  }
}

export async function readNews(): Promise<Snapshot> {
  if (process.env.MYSQL_DATABASE_URL) {
    const row = await readMySqlNews();
    return row ? { items: JSON.parse(row.content), revision: row.revision } : readLegacyBlob();
  }

  const path = localPath();
  if (!path) return readLegacyBlob();
  const db = localDatabase(path);
  try {
    const row = db.prepare("SELECT revision, content FROM news WHERE id = 1").get();
    return row ? { items: JSON.parse(String(row.content)), revision: String(row.revision) } : initial();
  } finally {
    db.close();
  }
}

export async function writeNews(items: ManagedNews[], revision: string) {
  const content = JSON.stringify(items);
  if (process.env.MYSQL_DATABASE_URL) return writeMySqlNews(content, revision);
  const path = localPath();
  if (!path) throw new Error("News storage has not been configured");
  const db = localDatabase(path);
  try {
    const statement = revision
      ? db.prepare("UPDATE news SET revision = ?, content = ? WHERE id = 1 AND revision = ?")
      : db.prepare("INSERT OR IGNORE INTO news (revision, content, id) VALUES (?, ?, 1)");
    const result = statement.run(randomUUID(), content, ...(revision ? [revision] : []));
    return result.changes === 1;
  } finally {
    db.close();
  }
}

export const getPublishedNews = cache(async (): Promise<HospitalNewsItem[]> => {
  const { items } = await readNews();
  return items.filter(item => item.published).map(item => ({
    slug: item.slug, date: item.date, dateLabel: item.dateLabel, hospitalId: item.hospitalId,
    hospital: item.hospital, title: item.title, summary: item.summary, paragraphs: item.paragraphs,
    translations: item.translations, original: item.original, download: item.download, video: item.video, photos: item.photos, coverImage: item.coverImage,
    uploadedPhotos: item.uploadedPhotos, uploadedVideos: item.uploadedVideos,
  }));
});
