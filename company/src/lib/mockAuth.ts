/**
 * ⚠️  MOCK AUTHENTICATION — PHASE 1 ONLY
 *
 * This file contains temporary mock credentials for frontend development
 * and testing purposes ONLY. These are NOT real users or secure credentials.
 *
 * TODO (Phase 2): Replace this entire file with real Supabase Auth.
 *
 * localStorage key used: "r2a_user"
 * This localStorage session is temporary and must be replaced with
 * real backend authentication (Supabase Auth) in Phase 2.
 */

import type { UserRole } from "@/lib/auth/roles";

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

export interface MockUser {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  /** ⚠️  Plaintext password — development only. NEVER do this in production. */
  _devPassword: string;
}

export interface SessionUser {
  id: string;
  name: string;
  email: string;
  role: UserRole;
}

// ---------------------------------------------------------------------------
// Mock user database — development/testing credentials ONLY
// ---------------------------------------------------------------------------

const MOCK_USERS: MockUser[] = [
  {
    id: "mock-admin-001",
    name: "Admin User",
    email: "admin@r2a.com",
    role: "admin",
    _devPassword: "admin123",
  },
  {
    id: "mock-care-001",
    name: "Care Agent",
    email: "care@r2a.com",
    role: "customer_care",
    _devPassword: "care123",
  },
  {
    id: "mock-ops-001",
    name: "Operations Manager",
    email: "operations@r2a.com",
    role: "operations_manager",
    _devPassword: "operations123",
  },
  {
    id: "mock-user-001",
    name: "John Doe",
    email: "user@r2a.com",
    role: "user",
    _devPassword: "user123",
  },
];

const SESSION_KEY = "r2a_user";

// ---------------------------------------------------------------------------
// Auth helpers
// ---------------------------------------------------------------------------

/**
 * Attempt login with email + password.
 * Returns the session user (no password) on success, or null on failure.
 *
 * TODO (Phase 2): Replace with Supabase signInWithPassword().
 */
export function mockSignIn(
  email: string,
  password: string
): SessionUser | null {
  const found = MOCK_USERS.find(
    (u) =>
      u.email.toLowerCase() === email.toLowerCase() &&
      u._devPassword === password
  );

  if (!found) return null;

  const session: SessionUser = {
    id: found.id,
    name: found.name,
    email: found.email,
    role: found.role,
  };

  // Persist session in localStorage — temporary, Phase 1 only
  if (typeof window !== "undefined") {
    localStorage.setItem(SESSION_KEY, JSON.stringify(session));
  }

  return session;
}

/**
 * Register a new user. Public registration always assigns role "user".
 * Stores the new user in a runtime-only list (resets on page refresh).
 *
 * TODO (Phase 2): Replace with Supabase signUp() + profile insert.
 */
export function mockRegister(
  name: string,
  email: string,
  phone: string,
  password: string
): SessionUser {
  const newUser: SessionUser = {
    id: `mock-reg-${Date.now()}`,
    name,
    email,
    role: "user", // Public registration always creates a "user" — not admin/care/ops
  };

  // Save session immediately after registration
  if (typeof window !== "undefined") {
    localStorage.setItem(SESSION_KEY, JSON.stringify(newUser));
  }

  return newUser;
}

/**
 * Retrieve the current session user from localStorage.
 * Returns null if no session exists.
 *
 * TODO (Phase 2): Replace with Supabase getUser() / getSession().
 */
export function getCurrentUser(): SessionUser | null {
  if (typeof window === "undefined") return null;

  const raw = localStorage.getItem(SESSION_KEY);
  if (!raw) return null;

  try {
    return JSON.parse(raw) as SessionUser;
  } catch {
    return null;
  }
}

/**
 * Sign out — removes the localStorage session.
 *
 * TODO (Phase 2): Replace with Supabase signOut().
 */
export function mockSignOut(): void {
  if (typeof window !== "undefined") {
    localStorage.removeItem(SESSION_KEY);
  }
}
