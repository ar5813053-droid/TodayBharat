import { describe, expect, it } from "vitest";
import {
  canManageUsers,
  canPublish,
  canSetArticleStatus,
  hasMinRole,
} from "@/lib/auth/roles";

describe("RBAC helpers", () => {
  it("enforces role hierarchy", () => {
    expect(hasMinRole("reporter", "reporter")).toBe(true);
    expect(hasMinRole("reporter", "editor")).toBe(false);
    expect(hasMinRole("editor", "reporter")).toBe(true);
    expect(hasMinRole("super_admin", "editor")).toBe(true);
    expect(hasMinRole(null, "reporter")).toBe(false);
  });

  it("restricts publishing to editors and above", () => {
    expect(canPublish("reporter")).toBe(false);
    expect(canPublish("editor")).toBe(true);
    expect(canPublish("super_admin")).toBe(true);
  });

  it("restricts user management to super admin", () => {
    expect(canManageUsers("editor")).toBe(false);
    expect(canManageUsers("super_admin")).toBe(true);
  });

  it("allows reporters only draft and review on own work", () => {
    expect(canSetArticleStatus("reporter", "draft", "review", true)).toBe(true);
    expect(canSetArticleStatus("reporter", "draft", "published", true)).toBe(
      false
    );
    expect(canSetArticleStatus("reporter", "draft", "review", false)).toBe(
      false
    );
    expect(canSetArticleStatus("editor", "draft", "published", false)).toBe(
      true
    );
  });
});
