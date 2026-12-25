"use server";

import { randomUUID } from "node:crypto";
import { redirect } from "next/navigation";
import { canPublish } from "@/lib/cms-roles";
import type { NewsTranslations } from "@/lib/news";
import { discardNewsImage, prepareNewsImage, saveNewsImage } from "@/lib/news-media";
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

  try {
    const { items, revision } = await readNews();
    if (revision !== field(data, "revision")) return { error: "The news list changed. Reload before saving again." };
    const previous = items.find(item => item.slug === slug);
    if (slug && !previous) return { error: "This announcement could not be found." };
    if (previous?.published && !canPublish(actor.role)) return { error: "Only publishers and administrators can edit published announcements." };
    const file = data.get("cover");
    const image = file instanceof File && file.size > 0 ? await prepareNewsImage(file) : undefined;
    if (image === null) return { error: "Choose a JPEG, PNG, or WebP image up to 2 MB." };
    const uploadedCover = image ? await saveNewsImage(image) : undefined;
    const coverImage = uploadedCover ?? (data.has("remove-cover") ? undefined : previous?.coverImage);
    const item: ManagedNews = {
      ...previous,
      slug: previous?.slug ?? randomUUID(),
      hospitalId,
      hospital: previous?.hospitalId === hospitalId ? previous.hospital : hospitals[hospitalId].name,
      date,
      dateLabel: new Intl.DateTimeFormat("en-GB", { dateStyle: "long", timeZone: "UTC" }).format(parsedDate),
      title, summary, translations, paragraphs: body.split(/\r?\n\s*\r?\n/), published,
      photos: previous?.photos ?? [], coverImage, lastEditedBy: actor.name,
    };
    const next = previous ? items.map(existing => existing.slug === slug ? item : existing) : [...items, item];
    if (!await writeNews(next, revision)) {
      if (uploadedCover) await discardNewsImage(uploadedCover).catch(() => undefined);
      return { error: "The news list changed. Reload before saving again." };
    }
    if (previous?.coverImage && previous.coverImage !== coverImage) {
      await discardNewsImage(previous.coverImage).catch(() => undefined);
    }
  } catch (error) {
    console.error("News CMS write failed", error);
    return { error: "Could not save the announcement. Try again." };
  }
  redirect(`${adminPath}?saved=1`);
}
