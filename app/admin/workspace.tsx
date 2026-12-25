import Link from "next/link";
import type { ReactNode } from "react";
import { LuFileText, LuSettings, LuUsers } from "react-icons/lu";
import { canManageTeam, roleLabels } from "@/lib/cms-roles";
import type { CmsIdentity } from "@/lib/cms-users";
import styles from "./workspace.module.css";

const sections = [
  { id: "news", label: "Announcements", href: "/admin/news", Icon: LuFileText },
  { id: "team", label: "Team access", href: "/admin/news?view=team", Icon: LuUsers },
  { id: "account", label: "Your account", href: "/admin/news?view=account", Icon: LuSettings },
] as const;

export function AdminWorkspace({ user, active, signOut, children }: {
  user: CmsIdentity;
  active: typeof sections[number]["id"];
  signOut: () => Promise<void>;
  children: ReactNode;
}) {
  return <main id="main-content" className={styles.workspace}>
    <aside className={styles.sidebar}>
      <Link href="/admin" className={styles.brand}>
        <img src="/assets/trust-logo.webp" alt="" width="34" height="34" /> SSST CMS
      </Link>
      <nav aria-label="CMS navigation">
        {sections.filter(section => section.id !== "team" || canManageTeam(user.role)).map(({ id, label, href, Icon }) => (
          <Link key={id} href={href} aria-current={active === id ? "page" : undefined}>
            <Icon aria-hidden="true" /> {label}
          </Link>
        ))}
      </nav>
      <Link href="/" className={styles.siteLink}>Hospital website</Link>
    </aside>
    <section className={styles.content}>
      <header className={styles.topbar}>
        <div><strong>{user.name}</strong><small>{roleLabels[user.role]}</small></div>
        <form action={signOut}><button className="btn btn-outline">Sign out</button></form>
      </header>
      <div className={styles.contentBody}>{children}</div>
    </section>
  </main>;
}
