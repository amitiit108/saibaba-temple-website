"use server";

import { randomUUID } from "node:crypto";
import { redirect } from "next/navigation";
import { canPublish } from "@/lib/cms-roles";
import type { NewsTranslations } from "@/lib/news";
import { discardNewsImage, prepareNewsImage, prepareNewsPhoto, prepareNewsVideo, saveNewsMedia } from "@/lib/news-media";
import { hospitals } from "@/lib/hospitals";
import { clearNewsAdmin, getCmsUser, signInNewsAdmin } from "@/lib/news-admin-session";
import { newsStorageConfigured, readNews, writeNews, type ManagedNews } from "@/lib/news-store";

type FormState = { error: string } | null;
const adminPath = "/admin/news";

function field(data: FormData, name: string) {
  const value = data.get(name);
  return typeof value === "string" ? value.trim() : "";
}

export async function login(_state: FormState, data: FormData): Promise<FormState> {
  const email = field(data, "email").toLowerCase();
  const password = data.get("password");
  try {
    if (typeof password !== "string" || !await signInNewsAdmin(email, password)) {
      return { error: "Sign-in failed. Check your credentials or try again later." };
    }
  } catch {
    return { error: "Sign-in is temporarily unavailable." };
  }
  redirect(adminPath);
}

export async function logout() {
  await clearNewsAdmin();
  redirect("/admin");
}

export async function saveAnnouncement(_state: FormState, data: FormData): Promise<FormState> {
  const actor = await getCmsUser();
  if (!actor) return { error: "Your session expired. Reload the page and sign in again." };
  if (!newsStorageConfigured()) return { error: "News storage has not been configured." };

  const slug = field(data, "slug");
  const hospitalId = field(data, "hospitalId");
  const date = field(data, "date");
  const title = field(data, "title");
  const summary = field(data, "summary");
  const body = field(data, "body");
  const published = field(data, "status") === "published";
  if (published && !canPublish(actor.role)) return { error: "Your role can save drafts only." };
  const parsedDate = new Date(`${date}T00:00:00Z`);
  const validDate = /^\d{4}-\d{2}-\d{2}$/.test(date) &&
    !Number.isNaN(parsedDate.getTime()) && parsedDate.toISOString().slice(0, 10) === date;
  if ((hospitalId !== "sainath" && hospitalId !== "saibaba") || !validDate ||
      !title || title.length > 150 || !summary || summary.length > 400 || !body || body.length > 20000) {
    return { error: "Choose a hospital and enter a valid date, title, summary, and announcement." };
  }

  const translations: NewsTranslations = {};
  for (const [locale, language] of [["hi", "Hindi"], ["mr", "Marathi"]] as const) {
    const translatedTitle = field(data, `${locale}-title`);
    const translatedSummary = field(data, `${locale}-summary`);
    const translatedBody = field(data, `${locale}-body`);
    if (!translatedTitle && !translatedSummary && !translatedBody) continue;
    if (!translatedTitle || !translatedSummary || !translatedBody ||
        translatedTitle.length > 150 || translatedSummary.length > 400 || translatedBody.length > 20000) {
      return { error: `Complete all three ${language} fields within their length limits, or leave them blank.` };
    }
    translations[locale] = { title: translatedTitle, summary: translatedSummary, paragraphs: translatedBody.split(/\r?\n\s*\r?\n/) };
  }

  const newlyUploaded: string[] = [];
  try {
    const { items, revision } = await readNews();
    if (revision !== field(data, "revision")) return { error: "The news list changed. Reload before saving again." };
    const previous = items.find(item => item.slug === slug);
    if (slug && !previous) return { error: "This announcement could not be found." };
    if (previous?.published && !canPublish(actor.role)) return { error: "Only publishers and administrators can edit published announcements." };

    const file = data.get("cover");
    const image = file instanceof File && file.size > 0 ? await prepareNewsImage(file) : undefined;
    if (image === null) return { error: "Choose a JPEG, PNG, or WebP cover image up to 2 MB." };

    const photoFiles = data.getAll("eventPhotos").filter((entry): entry is File => entry instanceof File && entry.size > 0);
    const videoFiles = data.getAll("eventVideos").filter((entry): entry is File => entry instanceof File && entry.size > 0);
    if (photoFiles.length > 10) return { error: "Upload up to 10 event photos at a time." };
    if (videoFiles.length > 5) return { error: "Upload up to 5 event videos at a time." };

    const preparedPhotos = [];
    for (const photoFile of photoFiles) {
      const prepared = await prepareNewsPhoto(photoFile);
      if (!prepared) return { error: "Each event photo must be a JPEG, PNG, or WebP image up to 5 MB." };
      preparedPhotos.push(prepared);
    }

    const preparedVideos = [];
    for (const videoFile of videoFiles) {
      const prepared = await prepareNewsVideo(videoFile);
      if (!prepared) return { error: "Each event video must be an MP4 or WebM file up to 50 MB." };
      preparedVideos.push(prepared);
    }

    const uploadedCover = image ? await saveNewsMedia(image) : undefined;
    if (uploadedCover) newlyUploaded.push(uploadedCover);
    const coverImage = uploadedCover ?? (data.has("remove-cover") ? undefined : previous?.coverImage);

    const addedPhotos: string[] = [];
    for (const prepared of preparedPhotos) {
      const key = await saveNewsMedia(prepared);
      newlyUploaded.push(key);
      addedPhotos.push(key);
    }

    const addedVideos: string[] = [];
    for (const prepared of preparedVideos) {
      const key = await saveNewsMedia(prepared);
      newlyUploaded.push(key);
      addedVideos.push(key);
    }

    const removedPhotos = new Set(data.getAll("remove-photo").filter((v): v is string => typeof v === "string"));
    const removedVideos = new Set(data.getAll("remove-video").filter((v): v is string => typeof v === "string"));
    const keptPhotos = (previous?.uploadedPhotos ?? []).filter(key => !removedPhotos.has(key));
    const keptVideos = (previous?.uploadedVideos ?? []).filter(key => !removedVideos.has(key));
    const uploadedPhotos = [...keptPhotos, ...addedPhotos];
    const uploadedVideos = [...keptVideos, ...addedVideos];

    const item: ManagedNews = {
      ...previous,
      slug: previous?.slug ?? randomUUID(),
      hospitalId,
      hospital: previous?.hospitalId === hospitalId ? previous.hospital : hospitals[hospitalId].name,
      date,
      dateLabel: new Intl.DateTimeFormat("en-GB", { dateStyle: "long", timeZone: "UTC" }).format(parsedDate),
      title, summary, translations, paragraphs: body.split(/\r?\n\s*\r?\n/), published,
      photos: previous?.photos ?? [],
      coverImage,
      uploadedPhotos: uploadedPhotos.length > 0 ? uploadedPhotos : undefined,
      uploadedVideos: uploadedVideos.length > 0 ? uploadedVideos : undefined,
      lastEditedBy: actor.name,
    };
    const next = previous ? items.map(existing => existing.slug === slug ? item : existing) : [...items, item];
    if (!await writeNews(next, revision)) {
      await Promise.all(newlyUploaded.map(key => discardNewsImage(key).catch(() => undefined)));
      return { error: "The news list changed. Reload before saving again." };
    }
    const toDiscard: string[] = [];
    if (previous?.coverImage && previous.coverImage !== coverImage) toDiscard.push(previous.coverImage);
    for (const key of previous?.uploadedPhotos ?? []) {
      if (removedPhotos.has(key)) toDiscard.push(key);
    }
    for (const key of previous?.uploadedVideos ?? []) {
      if (removedVideos.has(key)) toDiscard.push(key);
    }
    if (toDiscard.length > 0) {
      await Promise.all(toDiscard.map(key => discardNewsImage(key).catch(() => undefined)));
    }
  } catch (error) {
    if (newlyUploaded.length > 0) {
      await Promise.all(newlyUploaded.map(key => discardNewsImage(key).catch(() => undefined)));
    }
    console.error("News CMS write failed", error);
    return { error: "Could not save the announcement. Try again." };
  }
  redirect(`${adminPath}?saved=1`);
}
