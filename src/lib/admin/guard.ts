import "server-only";
import { notFound } from "next/navigation";
import { roles, type Role } from "./roles";

/**
 * The admin is a PROTOTYPE with no authentication. It is only reachable when explicitly enabled for
 * local review. In production builds it stays closed unless ADMIN_DEMO_IN_PRODUCTION=true is also set
 * (do NOT do that on a public host).
 */
export function adminEnabled() {
  if (process.env.ADMIN_PREVIEW !== "true") return false;
  if (process.env.NODE_ENV === "production" && process.env.ADMIN_DEMO_IN_PRODUCTION !== "true") return false;
  return true;
}
export function currentRole(): Role {
  const r = process.env.ADMIN_PREVIEW_ROLE as Role | undefined;
  return r && (roles as readonly string[]).includes(r) ? r : "owner";
}
/** Call at the top of every admin page AND every server action (actions are public endpoints). */
export function assertAdmin(): Role {
  if (!adminEnabled()) notFound();
  return currentRole();
}
