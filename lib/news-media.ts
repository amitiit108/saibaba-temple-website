import "server-only";
import { randomUUID } from "node:crypto";
import { mkdir, readFile, writeFile, unlink } from "node:fs/promises";
import { dirname, join } from "node:path";
import { azureError, azureNewsContainer } from "./news-azure";

const contentTypes = { jpg: "image/jpeg", png: "image/png", webp: "image/webp" } as const;
const mediaPath = "hospital-news/media";
const maxBytes = 2 * 1024 * 1024;

function imageExtension(bytes: Buffer): keyof typeof contentTypes | undefined {
  if (bytes.subarray(0, 3).equals(Buffer.from([255, 216, 255]))) return "jpg";
  if (bytes.subarray(0, 8).equals(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]))) return "png";
  if (bytes.toString("ascii", 0, 4) === "RIFF" && bytes.toString("ascii", 8, 12) === "WEBP") return "webp";
}

function localMediaDir() {
  const db = process.env.VERCEL ? undefined : process.env.CMS_LOCAL_DB;
  return db ? join(dirname(db), "news-media") : undefined;
}

export async function prepareNewsImage(file: File) {
  if (file.size > maxBytes) return null;
  const bytes = Buffer.from(await file.arrayBuffer());
  const extension = imageExtension(bytes);
  if (!extension || file.type !== contentTypes[extension]) return null;
  return { bytes, extension };
}

export async function saveNewsImage(image: NonNullable<Awaited<ReturnType<typeof prepareNewsImage>>>) {
  const key = `${randomUUID()}.${image.extension}`;
  const container = azureNewsContainer();
  if (container) {
    await container.getBlockBlobClient(`${mediaPath}/${key}`).uploadData(image.bytes, {
      blobHTTPHeaders: { blobContentType: contentTypes[image.extension] },
      conditions: { ifNoneMatch: "*" },
    });
  } else {
    const directory = localMediaDir();
    if (!directory) throw new Error("CMS media storage is unavailable");
    await mkdir(directory, { recursive: true, mode: 0o700 });
    await writeFile(join(directory, key), image.bytes, { flag: "wx", mode: 0o600 });
  }
  return key;
}

export async function discardNewsImage(key: string) {
  const container = azureNewsContainer();
  if (container) await container.getBlobClient(`${mediaPath}/${key}`).deleteIfExists();
  else {
    const directory = localMediaDir();
    if (directory) await unlink(join(directory, key));
  }
}

export async function readNewsImage(key: string) {
  const match = /^[0-9a-f-]{36}\.(jpg|png|webp)$/.exec(key);
  if (!match) return null;
  const contentType = contentTypes[match[1] as keyof typeof contentTypes];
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
