import { apiRequest } from "./apiClient";

export function getUsers(token) {
  return apiRequest("/api/users", { token });
}

export function updateUserRole(userId, role, token) {
  return apiRequest(`/api/users/${encodeURIComponent(userId)}/role`, {
    method: "PATCH",
    body: JSON.stringify({ rol: role }),
    token,
  });
}
