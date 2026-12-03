// FUTURE ROLES. Phase 1 has NO real authentication: the role is taken from ADMIN_PREVIEW_ROLE
// purely to demonstrate the permission model. Replace with real auth + authorization before any
// production use of the admin.
export const roles = ["owner", "administrator", "booking_manager", "sales", "content_editor"] as const;
export type Role = (typeof roles)[number];
export type Permission = "view_costs" | "edit_products" | "edit_pricing" | "edit_content" | "view_bookings" | "manage_suppliers" | "manage_settings";

export const rolePermissions: Record<Role, Permission[]> = {
  owner: ["view_costs", "edit_products", "edit_pricing", "edit_content", "view_bookings", "manage_suppliers", "manage_settings"],
  administrator: ["view_costs", "edit_products", "edit_pricing", "edit_content", "view_bookings", "manage_suppliers"],
  booking_manager: ["view_bookings", "manage_suppliers", "edit_products"],
  sales: ["view_bookings", "edit_pricing"],
  content_editor: ["edit_content"],
};
export const roleLabels: Record<Role, string> = { owner: "Owner", administrator: "Administrator", booking_manager: "Booking Manager", sales: "Sales", content_editor: "Content Editor" };
export const can = (role: Role, p: Permission) => rolePermissions[role].includes(p);
