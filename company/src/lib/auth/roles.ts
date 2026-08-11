/**
 * Role utilities for R2A Waste Innovation — Phase 1
 *
 * These helpers centralise all role-to-route mapping and permission checks.
 * TODO (Phase 2): Keep these helpers; swap the underlying session source for Supabase.
 */

import type { SessionUser } from "@/lib/mockAuth";

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

export type UserRole =
  | "admin"
  | "customer_care"
  | "operations_manager"
  | "user";

// ---------------------------------------------------------------------------
// Route mapping
// ---------------------------------------------------------------------------

/**
 * Returns the correct dashboard path for a given role.
 * Single source of truth — do NOT hardcode these paths elsewhere.
 */
export function getDashboardPath(role: UserRole): string {
  switch (role) {
    case "admin":
      return "/dashboard/admin";
    case "customer_care":
      return "/dashboard/customer-care";
    case "operations_manager":
      return "/dashboard/operations";
    case "user":
      return "/dashboard/user";
    default:
      return "/dashboard/user";
  }
}

// ---------------------------------------------------------------------------
// Permission checks
// ---------------------------------------------------------------------------

/**
 * Returns true if the session user has the specified role.
 */
export function hasRole(user: SessionUser | null, role: UserRole): boolean {
  if (!user) return false;
  return user.role === role;
}

/**
 * Returns true if the session user is allowed to access a given dashboard route.
 * A user may only access their own role's dashboard.
 */
export function canAccessRoute(
  user: SessionUser | null,
  route: string
): boolean {
  if (!user) return false;
  const allowed = getDashboardPath(user.role);
  return route === allowed || route.startsWith(allowed + "/");
}

// ---------------------------------------------------------------------------
// Role display labels
// ---------------------------------------------------------------------------

export function getRoleLabel(role: UserRole): string {
  switch (role) {
    case "admin":
      return "Administrator";
    case "customer_care":
      return "Customer Care";
    case "operations_manager":
      return "Operations Manager";
    case "user":
      return "Customer";
    default:
      return "User";
  }
}
