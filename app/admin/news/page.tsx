import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { LuArrowLeft, LuPlus } from "react-icons/lu";
import { getCmsUser } from "@/lib/news-admin-session";
import { canManageTeam, canPublish } from "@/lib/cms-roles";
import { newsStorageConfigured, readNews } from "@/lib/news-store";
import { hospitals } from "@/lib/hospitals";
import { logout } from "./actions";
import { AnnouncementForm } from "./forms";
import { MediaUploadField } from "./MediaUploadField";
import { AccountPanel, TeamPanel } from "./team";
import styles from "../workspace.module.css";
import { AdminWorkspace } from "../workspace";

export const metadata: Metadata = { title: "News administration", robots: { index: false, follow: false } };
const root = "/admin/news";

type Search = Record<string, string | string[] | undefined>;
function queryValue(value: Search[string]) {
  return typeof value === "string" ? value : "";
}

export default async function NewsAdminPage({ searchParams }: { searchParams: Promise<Search> }) {
  let user;
  try {
    user = await getCmsUser();
  } catch {
    return <main id="main-content" className={styles.signIn}><h1>News administration</h1><p role="alert">Account storage is unavailable. Try again later.</p></main>;
  }
  if (!user) redirect("/admin");

  const query = await searchParams;
  const view = queryValue(query.view);
  const edit = queryValue(query.edit);
  const saved = queryValue(query.saved);
  const team = view === "team";
  const account = view === "account";
  const editing = view === "new" || Boolean(edit);
  const storageReady = newsStorageConfigured();
  const snapshot = !team && !account && storageReady ? await readNews().catch(() => null) : null;
  const item = snapshot?.items.find(entry => entry.slug === edit);
  const status = queryValue(query.status);
  const hospital = queryValue(query.hospital);
  const search = queryValue(query.q);
  const announcements = snapshot?.items
    .filter(entry => !hospital || entry.hospitalId === hospital)
    .filter(entry => status !== "published" && status !== "draft" || entry.published === (status === "published"))
    .filter(entry => !search || entry.title.toLowerCase().includes(search.toLowerCase().trim()))
    .sort((first, second) => second.date.localeCompare(first.date));
  const heading = team ? "Team access" : account ? "Your account" : editing ? (edit ? "Edit announcement" : "New announcement") : "Announcements";

  return <AdminWorkspace user={user} active={team ? "team" : account ? "account" : "news"} signOut={logout}>
        {editing && <Link className={styles.back} href={root}><LuArrowLeft aria-hidden="true" /> Announcements</Link>}
        <div className={styles.heading}>
          <h1>{heading}</h1>
          {!team && !account && !editing && snapshot && <Link className="btn btn-primary" href={`${root}?view=new`}><LuPlus aria-hidden="true" /> New announcement</Link>}
        </div>
        {saved && <p className={styles.notice} role="status">{saved === "user" ? "Team changes saved." : "Announcement saved."}</p>}
        {team ? (
          canManageTeam(user.role) ? <TeamPanel actor={user} memberId={queryValue(query.member)} /> : <p role="alert">You do not have permission to manage the team.</p>
        ) : account ? <AccountPanel /> : !snapshot ? (
          <p role="alert">{storageReady ? "News storage is unavailable. Reload to try again." : "Configure news storage to manage announcements."}</p>
        ) : editing ? (
          edit && !item ? <p role="status">The selected announcement could not be found.</p>
          : item?.published && !canPublish(user.role) ? <p role="status">Published announcements can only be edited by publishers and administrators.</p>
          : <section className={styles.panel} aria-label={heading}>
          <AnnouncementForm key={`${item?.slug ?? "new"}:${snapshot.revision}`}>
            <input type="hidden" name="slug" value={item?.slug ?? ""} />
            <input type="hidden" name="revision" value={snapshot.revision} />
            <label>Hospital<select name="hospitalId" defaultValue={item?.hospitalId ?? ""} required>
              <option value="" disabled>Select a hospital</option>
              <option value="sainath">{hospitals.sainath.name}</option>
              <option value="saibaba">{hospitals.saibaba.name}</option>
            </select></label>
            <label>Title<input name="title" defaultValue={item?.title} maxLength={150} required /></label>
            <label>Date<input name="date" type="date" defaultValue={item?.date} required /></label>
            <label>Summary<textarea name="summary" defaultValue={item?.summary} maxLength={400} rows={3} required /></label>
            <label>Announcement<textarea name="body" defaultValue={item?.paragraphs.join("\n\n")} maxLength={20000} rows={9} required /></label>
            <h3>Translations</h3>
            <p>Optional Hindi and Marathi copy for the landing page, archive, and article.</p>
            {([["hi", "Hindi (हिंदी)"], ["mr", "Marathi (मराठी)"]] as const).map(([locale, language]) => {
              const translation = item?.translations?.[locale];
              return <details key={locale} className={styles.translation}>
                <summary>{language}</summary>
                <label>{language} title<input name={`${locale}-title`} defaultValue={translation?.title} maxLength={150} lang={locale} /></label>
                <label>{language} summary<textarea name={`${locale}-summary`} defaultValue={translation?.summary} maxLength={400} rows={3} lang={locale} /></label>
                <label>{language} announcement<textarea name={`${locale}-body`} defaultValue={translation?.paragraphs.join("\n\n")} maxLength={20000} rows={5} lang={locale} /></label>
              </details>;
            })}
            <MediaUploadField
              name="cover"
              kind="cover"
              label="Cover image"
              buttonLabel="Choose cover image"
              hint="JPEG, PNG or WebP, up to 2 MB"
              accept="image/jpeg,image/png,image/webp"
            />
            {item?.coverImage && <label className={styles.mediaRemove}><span><input name="remove-cover" type="checkbox" /> Remove the current cover image</span></label>}
            <h3>Event photos &amp; videos</h3>
            <p>Upload additional event photos or videos to display on this announcement page.</p>
            <MediaUploadField
              name="eventPhotos"
              kind="photo"
              label="Event photos"
              buttonLabel="Choose photos"
              hint="JPEG, PNG or WebP, up to 5 MB each (max 10 per save)"
              accept="image/jpeg,image/png,image/webp"
              multiple
            />
            {item?.uploadedPhotos && item.uploadedPhotos.length > 0 && (
              <div className={styles.mediaGrid}>
                {item.uploadedPhotos.map((key, index) => (
                  <div key={key} className={styles.mediaItem}>
                    <img src={`/api/news/media/${key}`} alt={`Uploaded event photo ${index + 1}`} />
                    <label className={styles.mediaRemove}>
                      <input type="checkbox" name="remove-photo" value={key} /> Remove
                    </label>
                  </div>
                ))}
              </div>
            )}
            <MediaUploadField
              name="eventVideos"
              kind="video"
              label="Event videos"
              buttonLabel="Choose videos"
              hint="MP4 or WebM, up to 50 MB each (max 5 per save)"
              accept="video/mp4,video/webm"
              multiple
            />
            {item?.uploadedVideos && item.uploadedVideos.length > 0 && (
              <div className={styles.mediaGrid}>
                {item.uploadedVideos.map((key, index) => (
                  <div key={key} className={styles.mediaItem}>
                    <video className={styles.mediaVideo} controls preload="metadata" playsInline aria-label={`Uploaded event video ${index + 1}`}>
                      <source src={`/api/news/media/${key}`} type={key.endsWith(".webm") ? "video/webm" : "video/mp4"} />
                    </video>
                    <label className={styles.mediaRemove}>
                      <input type="checkbox" name="remove-video" value={key} /> Remove
                    </label>
                  </div>
                ))}
              </div>
            )}
            {item && (item.photos.length > 0 || item.video) && (
              <small>This announcement also includes {item.photos.length} built-in archive photo{item.photos.length === 1 ? "" : "s"}{item.video ? " and 1 built-in video" : ""}.</small>
            )}
            {canPublish(user.role) ? <label>Status<select name="status" defaultValue={item?.published ? "published" : "draft"}>
              <option value="draft">Draft</option>
              <option value="published">Published</option>
            </select></label> : <p>Saved as a draft for a publisher to review.</p>}
          </AnnouncementForm>
          </section>
        ) : (
          <section className={styles.panel} aria-label="Announcement list">
            <form className={styles.filters} method="get">
              <label>Search<input name="q" defaultValue={search} placeholder="Search titles" /></label>
              <label>Hospital<select name="hospital" defaultValue={hospital}>
                <option value="">All hospitals</option>
                <option value="sainath">{hospitals.sainath.name}</option>
                <option value="saibaba">{hospitals.saibaba.name}</option>
              </select></label>
              <label>Status<select name="status" defaultValue={status}>
                <option value="">All statuses</option>
                <option value="draft">Draft</option>
                <option value="published">Published</option>
              </select></label>
              <button className="btn btn-outline">Apply filters</button>
            </form>
            <div className={styles.tableWrap}>
              <table className={styles.table}>
                <thead><tr><th scope="col">Title</th><th scope="col">Hospital</th><th scope="col">Date</th><th scope="col">Status</th></tr></thead>
                <tbody>{announcements?.map(entry => (
                  <tr key={entry.slug}>
                    <td>{entry.published && !canPublish(user.role) ? entry.title : <Link href={`${root}?edit=${entry.slug}`}>{entry.title}</Link>}
                      {entry.lastEditedBy && <small>Last edited by {entry.lastEditedBy}</small>}
                    </td>
                    <td>{hospitals[entry.hospitalId].name}</td>
                    <td><time dateTime={entry.date}>{entry.dateLabel}</time></td>
                    <td><span className={styles.status} data-published={entry.published}>{entry.published ? "Published" : "Draft"}</span></td>
                  </tr>
                ))}</tbody>
              </table>
              {announcements?.length === 0 && <p>No announcements match these filters.</p>}
            </div>
          </section>
        )}
  </AdminWorkspace>;
}
