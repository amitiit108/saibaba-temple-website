"use client";

import { useActionState, type ReactNode } from "react";
import { login, saveAnnouncement } from "./actions";
import { changeCmsPassword, saveTeamMember } from "./team-actions";

export function LoginForm() {
  const [state, action, pending] = useActionState(login, null);
  return (
    <form action={action} className="cms-form">
      <label>Email address<input type="email" name="email" autoComplete="username" required /></label>
      <label>Password<input type="password" name="password" autoComplete="current-password" required /></label>
      {state && <p role="alert">{state.error}</p>}
      <button className="btn btn-primary" disabled={pending}>Sign in</button>
    </form>
  );
}

export function AnnouncementForm({ children }: { children: ReactNode }) {
  const [state, action, pending] = useActionState(saveAnnouncement, null);
  return (
    <form action={action} className="cms-form">
      {children}
      {state && <p role="alert">{state.error}</p>}
      <button className="btn btn-primary" disabled={pending}>{pending ? "Saving…" : "Save announcement"}</button>
    </form>
  );
}

export function AccountForm({ children, kind, label }: { children: ReactNode; kind: "team" | "password"; label: string }) {
  const [state, action, pending] = useActionState(kind === "team" ? saveTeamMember : changeCmsPassword, null);
  return <form action={action} className="cms-form">
    {children}
    {state && <p role="alert">{state.error}</p>}
    <button className="btn btn-primary" disabled={pending}>{pending ? "Saving…" : label}</button>
  </form>;
}
