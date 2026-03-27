import { appConfig } from "@/core/config/app-config";
import {
  getAccessToken,
  getRefreshToken,
  setTokens,
  clearTokens,
} from "@/core/auth/session";
import { ApiError, normalizeApiError, parseResponseBody } from "./errors";
import type { RequestOptions } from "./types";

const REFRESH_ENDPOINT = "/auth/refresh";
const API_BASE_URL = appConfig.apiBaseUrl.replace(/\/+$/, "");

// Mutex to prevent concurrent token refresh requests
let refreshPromise: Promise<string | null> | null = null;

async function refreshAccessToken(): Promise<string | null> {
  if (refreshPromise) return refreshPromise;

  refreshPromise = (async () => {
    const refresh = getRefreshToken();
    if (!refresh) return null;

    try {
      const res = await fetch(`${API_BASE_URL}${REFRESH_ENDPOINT}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ refresh }),
      });

      if (!res.ok) {
        clearTokens();
        return null;
      }

      const data = await parseResponseBody(res);
      const access = typeof data?.access === "string" ? data.access : null;
      const nextRefresh = typeof data?.refresh === "string" ? data.refresh : refresh;

      if (!access) {
        clearTokens();
        return null;
      }

      setTokens(access, nextRefresh);
      return access;
    } catch {
      clearTokens();
      return null;
    }
  })();

  try {
    return await refreshPromise;
  } finally {
    refreshPromise = null;
  }
}

export async function httpClient<T = unknown>(
  endpoint: string,
  options: RequestOptions = {},
): Promise<T> {
  const { method = "GET", body, headers = {}, auth = true, signal } = options;

  const normalizedEndpoint = endpoint.startsWith("/") ? endpoint : `/${endpoint}`;
  const url = `${API_BASE_URL}${normalizedEndpoint}`;
  const isFormDataBody = typeof FormData !== "undefined" && body instanceof FormData;
  const requestHeaders: Record<string, string> = {
    ...(isFormDataBody ? {} : { "Content-Type": "application/json" }),
    ...headers,
  };
  const requestBody: BodyInit | undefined = isFormDataBody
    ? (body as FormData)
    : body !== undefined
      ? JSON.stringify(body)
      : undefined;

  if (auth) {
    const token = getAccessToken();
    if (token) {
      requestHeaders["Authorization"] = `Bearer ${token}`;
    }
  }

  const runRequest = () =>
    fetch(url, {
      method,
      headers: requestHeaders,
      body: requestBody,
      signal,
    });

  let res = await runRequest();

  // Avoid refresh loops when refreshing tokens or unauthenticated routes
  const isRefreshCall = normalizedEndpoint === REFRESH_ENDPOINT;
  const canRefresh = auth && !isRefreshCall;

  // Attempt token refresh on 401 (single retry)
  if (res.status === 401 && canRefresh) {
    const newToken = await refreshAccessToken();
    if (newToken) {
      requestHeaders["Authorization"] = `Bearer ${newToken}`;
      res = await runRequest();
    } else {
      clearTokens();
    }
  }

  if (res.status === 204) return undefined as T;

  const data = await parseResponseBody(res);

  if (!res.ok) {
    throw normalizeApiError(res, data);
  }

  if (data === undefined) {
    return undefined as T;
  }

  return data as T;
}

export { ApiError };
