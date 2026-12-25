import "server-only";
import { randomUUID } from "node:crypto";
import { mkdir, readFile, writeFile, unlink } from "node:fs/promises";
import { dirname, join } from "node:path";
import { azureError, azureNewsContainer } from "./news-azure";

const imageContentTypes = { jpg: "image/jpeg", png: "image/png", webp: "image/webp" } as const;
const videoContentTypes = { mp4: "video/mp4", webm: "video/webm" } as const;
const allContentTypes = { ...imageContentTypes, ...videoContentTypes } as const;

type ImageExtension = keyof typeof imageContentTypes;
type VideoExtension = keyof typeof videoContentTypes;
type MediaExtension = keyof typeof allContentTypes;

export type PreparedNewsMedia = { bytes: Buffer; extension: MediaExtension; contentType: string };

const mediaPath = "hospital-news/media";
const maxCoverBytes = 2 * 1024 * 1024;
const maxPhotoBytes = 5 * 1024 * 1024;
const maxVideoBytes = 50 * 1024 * 1024;
const mediaKeyPattern = /^[0-9a-f-]{36}\.(jpg|png|webp|mp4|webm)$/;

function imageExtension(bytes: Buffer): ImageExtension | undefined {
  if (bytes.subarray(0, 3).equals(Buffer.from([255, 216, 255]))) return "jpg";
  if (bytes.subarray(0, 8).equals(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]))) return "png";
  if (bytes.toString("ascii", 0, 4) === "RIFF" && bytes.toString("ascii", 8, 12) === "WEBP") return "webp";
}

function videoExtension(bytes: Buffer): VideoExtension | undefined {
  if (bytes.length >= 12 && bytes.toString("ascii", 4, 8) === "ftyp") return "mp4";
  if (bytes.length >= 4 && bytes.subarray(0, 4).equals(Buffer.from([0x1a, 0x45, 0xdf, 0xa3]))) return "webm";
}

function localMediaDir() {
  const db = process.env.VERCEL ? undefined : process.env.CMS_LOCAL_DB;
  return db ? join(dirname(db), "news-media") : undefined;
}

export async function prepareNewsImage(file: File, maxBytes = maxCoverBytes): Promise<PreparedNewsMedia | null> {
  if (file.size === 0 || file.size > maxBytes) return null;
  const bytes = Buffer.from(await file.arrayBuffer());
  const extension = imageExtension(bytes);
  if (!extension || file.type !== imageContentTypes[extension]) return null;
  return { bytes, extension, contentType: imageContentTypes[extension] };
}

export async function prepareNewsPhoto(file: File): Promise<PreparedNewsMedia | null> {
  return prepareNewsImage(file, maxPhotoBytes);
}

export async function prepareNewsVideo(file: File): Promise<PreparedNewsMedia | null> {
  if (file.size === 0 || file.size > maxVideoBytes) return null;
  const bytes = Buffer.from(await file.arrayBuffer());
  const extension = videoExtension(bytes);
  if (!extension || file.type !== videoContentTypes[extension]) return null;
  return { bytes, extension, contentType: videoContentTypes[extension] };
}

export async function saveNewsMedia(media: PreparedNewsMedia) {
  const key = `${randomUUID()}.${media.extension}`;
  const container = azureNewsContainer();
  if (container) {
    await container.getBlockBlobClient(`${mediaPath}/${key}`).uploadData(media.bytes, {
      blobHTTPHeaders: { blobContentType: media.contentType },
      conditions: { ifNoneMatch: "*" },
    });
  } else {
    const directory = localMediaDir();
    if (!directory) throw new Error("CMS media storage is unavailable");
    await mkdir(directory, { recursive: true, mode: 0o700 });
    await writeFile(join(directory, key), media.bytes, { flag: "wx", mode: 0o600 });
  }
  return key;
}

export const saveNewsImage = saveNewsMedia;

export async function discardNewsImage(key: string) {
  if (!mediaKeyPattern.test(key)) return;
  const container = azureNewsContainer();
  if (container) await container.getBlobClient(`${mediaPath}/${key}`).deleteIfExists();
  else {
    const directory = localMediaDir();
    if (directory) await unlink(join(directory, key));
  }
}

export async function readNewsMedia(key: string) {
  const match = mediaKeyPattern.exec(key);
  if (!match) return null;
  const contentType = allContentTypes[match[1] as MediaExtension];
  const container = azureNewsContainer();
  try {
    if (container) {
      const bytes = await container.getBlobClient(`${mediaPath}/${key}`).downloadToBuffer();
      return { bytes, contentType };
    }
    const directory = localMediaDir();
    return directory ? { bytes: await readFile(join(directory, key)), contentType } : null;
  } catch (error) {
    if (azureError(error, 404, "BlobNotFound") || (error as NodeJS.ErrnoException)?.code === "ENOENT") return null;
    throw error;
  }
}

export const readNewsImage = readNewsMedia;
