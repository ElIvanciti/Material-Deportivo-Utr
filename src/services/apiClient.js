const API_URL =
  process.env.EXPO_PUBLIC_API_URL || "https://proyecto-idgs9-v1.onrender.com";
const API_APP_TOKEN =
  process.env.EXPO_PUBLIC_API_APP_TOKEN ||
  "utr-idgs9-equipo-b2-3bd3b5d9af80f95dc5f77574";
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

function getErrorMessage(data, fallback) {
  const validationMessages = Array.isArray(data?.errors)
    ? data.errors
        .map((item) =>
          typeof item?.mensaje === "string" ? item.mensaje.trim() : "",
        )
        .filter(Boolean)
    : [];
  return validationMessages.length
    ? validationMessages.join(" ")
    : data?.message || fallback;
}

export async function apiRequest(path, options = {}) {
  const { token, headers: requestHeaders, ...fetchOptions } = options;
  const headers = {
    Accept: "application/json",
    ...(fetchOptions.body ? { "Content-Type": "application/json" } : {}),
    ...requestHeaders,
    "x-api-token": API_APP_TOKEN.trim(),
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };
  const baseUrl = API_URL.trim().replace(/\/+$/, "");
  const endpoint = path.replace(/^\/+/, "");
  const response = await fetch(`${baseUrl}/${endpoint}`, {
    ...fetchOptions,
    headers,
  });

  if (response.status === 401) {
    if (unauthorizedHandler) await unauthorizedHandler();
    throw new ApiError("La sesión expiró. Inicia sesión nuevamente.", 401);
  }

  const responseText = await response.text();
  let data = null;
  if (responseText) {
    try {
      data = JSON.parse(responseText);
    } catch {
      if (response.status !== 403) {
        throw new Error("La API devolvió una respuesta no válida.");
      }
    }
  }

  if (response.status === 403) {
    const error = new ApiError(
      getErrorMessage(
        data,
        "No tienes permisos para realizar esta acción.",
      ),
      403,
    );
    if (forbiddenHandler) await forbiddenHandler(error.message);
    throw error;
  }

  if (!response.ok) {
    throw new ApiError(
      getErrorMessage(data, `Error de API (${response.status}).`),
      response.status,
    );
  }
  return data;
}
