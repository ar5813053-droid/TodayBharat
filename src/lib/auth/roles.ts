import type { UserRole } from "@/types/database";

export const ROLE_HIERARCHY: Record<UserRole, number> = {
  reporter: 1,
  editor: 2,
  super_admin: 3,
};

export function hasMinRole(
  role: UserRole | null | undefined,
  required: UserRole
): boolean {
  if (!role) return false;
  return ROLE_HIERARCHY[role] >= ROLE_HIERARCHY[required];
}

export function canManageUsers(role: UserRole | null | undefined): boolean {
  return role === "super_admin";
}

export function canPublish(role: UserRole | null | undefined): boolean {
  return hasMinRole(role, "editor");
}

export function canEditAnyArticle(role: UserRole | null | undefined): boolean {
  return hasMinRole(role, "editor");
}

export function canManageCategories(role: UserRole | null | undefined): boolean {
  return hasMinRole(role, "editor");
}

export function canManageSettings(role: UserRole | null | undefined): boolean {
  return role === "super_admin";
}

export function canSubmitForReview(role: UserRole | null | undefined): boolean {
  return hasMinRole(role, "reporter");
}

/** Allowed status transitions by role */
export function canSetArticleStatus(
  role: UserRole | null | undefined,
  from: string,
  to: string,
  isAuthor: boolean
): boolean {
  if (!role) return false;
  if (role === "super_admin" || role === "editor") {
    return true;
  }
  // reporter
  if (!isAuthor) return false;
  if (to === "draft") return true;
  if (to === "review" && (from === "draft" || from === "review")) return true;
  return false;
}
