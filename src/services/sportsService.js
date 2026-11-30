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

export function createItem(item, token) {
  return apiRequest("/api/sports/items", {
    method: "POST",
    body: JSON.stringify(item),
    token,
  });
}

export function updateItem(itemId, item, token) {
  return apiRequest(`/api/sports/items/${encodeURIComponent(itemId)}`, {
    method: "PATCH",
    body: JSON.stringify(item),
    token,
  });
}

export function returnLoan(loanId, details, token) {
  return apiRequest(
    `/api/sports/loans/${encodeURIComponent(loanId)}/return`,
    {
      method: "PATCH",
      body: JSON.stringify(details),
      token,
    },
  );
}
