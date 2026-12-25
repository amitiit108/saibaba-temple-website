import Link from "next/link";
import { listCmsUsers, type CmsIdentity } from "@/lib/cms-users";
import { roleLabels, teamRoles } from "@/lib/cms-roles";
import { AccountForm } from "./forms";
import styles from "../workspace.module.css";

export async function TeamPanel({ actor, memberId }: { actor: CmsIdentity; memberId: string }) {
  const users = await listCmsUsers().catch(() => null);
  if (!users) return <p role="alert">Team storage is unavailable. Reload to try again.</p>;
  const mayEdit = (user: CmsIdentity) => user.id !== actor.id && user.role !== "owner" &&
    (actor.role === "owner" || user.role !== "administrator");
  const member = users.find(user => user.id === memberId && mayEdit(user));
  const roles = teamRoles.filter(role => role !== "administrator" || actor.role === "owner");

  return <div className={styles.team}>
    <section className={styles.panel}>
      <h2>Team members</h2>
      <div className={styles.tableWrap}>
        <table className={styles.table}>
          <thead><tr><th scope="col">Name</th><th scope="col">Role</th><th scope="col">Access</th></tr></thead>
          <tbody>{users.map(user => <tr key={user.id}>
            <td>{mayEdit(user) ? <Link href={`/admin/news?view=team&member=${user.id}`}>{user.name}</Link> : user.name}<small>{user.email}</small></td>
            <td>{roleLabels[user.role]}</td>
            <td>{user.active ? "Active" : "Disabled"}</td>
          </tr>)}</tbody>
        </table>
      </div>
      <details className={styles.translation}><summary>Role permissions</summary>
        <p><strong>Owner:</strong> Manages all roles and publishes announcements.</p>
        <p><strong>Administrator:</strong> Manages editors and publishers and can publish.</p>
        <p><strong>Publisher:</strong> Creates, edits, publishes, and unpublishes announcements.</p>
        <p><strong>Editor:</strong> Creates and edits drafts.</p>
      </details>
    </section>
    <section className={styles.panel}>
      <h2>{member ? "Manage account" : "Add team member"}</h2>
      {member && <p>{member.email} · <Link href="/admin/news?view=team">Add another member</Link></p>}
      {memberId && !member && <p role="alert">You cannot manage the selected account.</p>}
      <AccountForm key={member?.id ?? "new"} kind="team" label={member ? "Save account" : "Create account"}>
        {member ? <input type="hidden" name="id" value={member.id} /> : <>
          <label>Name<input name="name" maxLength={100} required /></label>
          <label>Email<input name="email" type="email" autoComplete="off" required /></label>
        </>}
        <label>Role<select name="role" defaultValue={member?.role ?? "editor"}>
          {roles.map(role => <option key={role} value={role}>{roleLabels[role]}</option>)}
        </select></label>
        {member && <label>Access<select name="active" defaultValue={member.active ? "1" : "0"}>
          <option value="1">Active</option><option value="0">Disabled</option>
        </select></label>}
        <label>{member ? "New password (optional)" : "Initial password"}
          <input name="password" type="password" autoComplete="new-password" minLength={12} maxLength={128} required={!member} />
        </label>
      </AccountForm>
    </section>
  </div>;
}

export function AccountPanel() {
  return <section className={styles.panel}>
    <h2>Change password</h2>
    <AccountForm kind="password" label="Change password">
      <label>Current password<input name="current" type="password" autoComplete="current-password" required /></label>
      <label>New password<input name="password" type="password" autoComplete="new-password" minLength={12} maxLength={128} required /></label>
      <label>Confirm new password<input name="confirm" type="password" autoComplete="new-password" minLength={12} maxLength={128} required /></label>
    </AccountForm>
  </section>;
}
