"use server";

import { randomUUID } from "node:crypto";
import { redirect } from "next/navigation";
import { canManageTeam, teamRoles, type TeamRole } from "@/lib/cms-roles";
import { addCmsUser, findCmsUserById, updateCmsMember, updateCmsPassword } from "@/lib/cms-users";
import { checkCmsPassword, clearNewsAdmin, getCmsUser, hashCmsPassword, validCmsEmail, validCmsPassword } from "@/lib/news-admin-session";

type State = { error: string } | null;

function field(data: FormData, name: string) {
  const value = data.get(name);
  return typeof value === "string" ? value : "";
}

export async function saveTeamMember(_state: State, data: FormData): Promise<State> {
  const actor = await getCmsUser();
  if (!actor || !canManageTeam(actor.role)) return { error: "You do not have permission to manage users." };

  const id = field(data, "id");
  const role = field(data, "role") as TeamRole;
  const password = field(data, "password");
  if (!teamRoles.includes(role) || (role === "administrator" && actor.role !== "owner")) {
    return { error: "You cannot assign this role." };
  }
  if ((!id || password) && !validCmsPassword(password)) return { error: "Passwords must have 12–128 characters." };

  try {
    if (id) {
      const member = await findCmsUserById(id);
      if (!member || member.id === actor.id || member.role === "owner" ||
          (member.role === "administrator" && actor.role !== "owner")) {
        return { error: "You cannot change this account." };
      }
      if (!await updateCmsMember(member, role, field(data, "active") === "1", password ? await hashCmsPassword(password) : undefined)) {
        return { error: "The account could not be updated." };
      }
    } else {
      const email = field(data, "email").trim().toLowerCase();
      const name = field(data, "name").trim();
      const reservedEmail = process.env.CMS_OWNER_EMAIL?.trim().toLowerCase();
      if (!validCmsEmail(email) || email === reservedEmail || !name || name.length > 100) {
        return { error: "Enter a valid name and an available email address." };
      }
      if (!await addCmsUser(randomUUID(), email, name, role, await hashCmsPassword(password))) {
        return { error: "An account already uses that email address." };
      }
    }
  } catch {
    return { error: "User storage is temporarily unavailable." };
  }
  redirect("/admin/news?view=team&saved=user");
}

export async function changeCmsPassword(_state: State, data: FormData): Promise<State> {
  const actor = await getCmsUser();
  if (!actor) return { error: "Sign in again to change your password." };
  const current = field(data, "current");
  const password = field(data, "password");
  if (!validCmsPassword(password) || password !== field(data, "confirm")) {
    return { error: "Enter a matching new password with 12–128 characters." };
  }
  try {
    const user = await findCmsUserById(actor.id);
    if (!user || current.length > 128 || !await checkCmsPassword(current, user.password_hash)) {
      return { error: "The current password is incorrect." };
    }
    if (!await updateCmsPassword(user, await hashCmsPassword(password))) return { error: "The account changed. Please retry." };
    await clearNewsAdmin();
  } catch {
    return { error: "Could not change the password. Try again." };
  }
  redirect("/admin");
}
