import { apiRequest } from "./apiClient";

export function getItems({ token, ...filters } = {}) {
  const query = new URLSearchParams(filters).toString();
  return apiRequest(`/api/sports/items${query ? `?${query}` : ""}`, { token });
}

export function getLoans(token) {
  return apiRequest("/api/sports/loans", { token });
}

export function createLoan(loan, token) {
  return apiRequest("/api/sports/loans", {
    method: "POST",
    body: JSON.stringify(loan),
    token,
  });
}
