export function isAdminAuthenticated() {
  return sessionStorage.getItem("admin-auth") === "true";
}

export function unlockAdmin() {
  sessionStorage.setItem("admin-auth", "true");
}

export function logoutAdmin() {
  sessionStorage.removeItem("admin-auth");
}
