import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { cmsAccountsConfigured } from "@/lib/cms-users";
import { getCmsUser } from "@/lib/news-admin-session";
import { LoginForm } from "./news/forms";
import styles from "./workspace.module.css";

export const metadata: Metadata = {
  title: "CMS sign-in",
  robots: { index: false, follow: false },
};

export default async function AdminPage() {
  let accountStorageAvailable = cmsAccountsConfigured();
  const user = await getCmsUser().catch(() => {
    accountStorageAvailable = false;
    return undefined;
  });
  if (user) redirect("/admin/news");

  return <main id="main-content" className={styles.signIn}>
    <section className={styles.signInCard}>
      <img src="/assets/trust-logo.webp" alt="" width="52" height="52" />
      <h1>SSST CMS</h1>
      <p>Sign in to manage the hospital website.</p>
      {accountStorageAvailable ? <LoginForm /> : <p role="alert">CMS sign-in is currently unavailable.</p>}
      <Link href="/">Back to hospital website</Link>
    </section>
  </main>;
}
