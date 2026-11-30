const API_URL = process.env.EXPO_PUBLIC_API_URL;
const API_APP_TOKEN = process.env.EXPO_PUBLIC_API_APP_TOKEN;
let unauthorizedHandler = null;
let forbiddenHandler = null;

export class ApiError extends Error {
  constructor(message, status) {
    super(message);
    this.name = "ApiError";
    this.status = status;
  }
}

export function setUnauthorizedHandler(handler) {
  unauthorizedHandler = handler;
}

export function setForbiddenHandler(handler) {
  forbiddenHandler = handler;
}

export async function apiRequest(path, options = {}) {
  if (!API_URL?.trim()) {
    throw new Error("Configura EXPO_PUBLIC_API_URL en el archivo .env.");
  }
  if (!API_APP_TOKEN?.trim()) {
    throw new Error("Configura EXPO_PUBLIC_API_APP_TOKEN en el archivo .env.");
  }

  const { token, headers: requestHeaders, ...fetchOptions } = options;
  const headers = {
    Accept: "application/json",
    ...(fetchOptions.body ? { "Content-Type": "application/json" } : {}),
    ...requestHeaders,
    "x-api-token": API_APP_TOKEN.trim(),
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };
  const response = await fetch(`${API_URL.trim().replace(/\/$/, "")}${path}`, {
    ...fetchOptions,
    headers,
  });

  if (response.status === 401) {
    if (unauthorizedHandler) await unauthorizedHandler();
    throw new ApiError("La sesión expiró. Inicia sesión nuevamente.", 401);
  }
  if (response.status === 403) {
    const error = new ApiError(
      "No tienes permisos para realizar esta acción.",
      403,
    );
    if (forbiddenHandler) await forbiddenHandler(error.message);
    throw error;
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
    throw new ApiError(
      data?.message || `Error de API (${response.status}).`,
      response.status,
    );
  }
  return data;
}
