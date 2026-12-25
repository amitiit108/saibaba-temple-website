export const teamRoles = ["administrator", "publisher", "editor"] as const;
export type TeamRole = typeof teamRoles[number];
export type CmsRole = "owner" | TeamRole;

export const roleLabels: Record<CmsRole, string> = {
  owner: "Owner",
  administrator: "Administrator",
  publisher: "Publisher",
  editor: "Editor",
};

export function canPublish(role: CmsRole) {
  return role !== "editor";
}

export function canManageTeam(role: CmsRole) {
  return role === "owner" || role === "administrator";
}
