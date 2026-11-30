const API_URL = process.env.EXPO_PUBLIC_API_URL;
const API_APP_TOKEN = process.env.EXPO_PUBLIC_API_APP_TOKEN;
let unauthorizedHandler = null;

export function setUnauthorizedHandler(handler) {
  unauthorizedHandler = handler;
}

export async function apiRequest(path, options = {}) {
  if (!API_URL) {
    throw new Error("Configura EXPO_PUBLIC_API_URL en el archivo .env.");
  }

  const { token, headers: requestHeaders, ...fetchOptions } = options;
  const headers = {
    Accept: "application/json",
    ...(fetchOptions.body ? { "Content-Type": "application/json" } : {}),
    ...(API_APP_TOKEN ? { "x-api-token": API_APP_TOKEN } : {}),
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...requestHeaders,
  };
  const response = await fetch(`${API_URL.replace(/\/$/, "")}${path}`, {
    ...fetchOptions,
    headers,
  });

  if (response.status === 401) {
    if (unauthorizedHandler) await unauthorizedHandler();
    throw new Error("La sesión expiró. Inicia sesión nuevamente.");
  }
  if (response.status === 403) {
    throw new Error("No tienes permisos para realizar esta acción.");
  }

  const responseText = await response.text();
  let data = null;
  if (responseText) {
    try {
      data = JSON.parse(responseText);
    } catch {
      throw new Error("La API devolvió una respuesta no válida.");
    }
  }
  if (!response.ok) {
    throw new Error(data?.message || `Error de API (${response.status}).`);
  }
  return data;
}
