export type ApiErrorDetails = Record<string, unknown>;

export class ApiError extends Error {
  constructor(
    public status: number,
    public code: string,
    public data: ApiErrorDetails = {},
    public requestId?: string,
  ) {
    super(
      typeof data.message === "string"
        ? data.message
        : typeof data.error === "string"
          ? data.error
          : "Request failed",
    );
    this.name = "ApiError";
  }
}

type BackendErrorPayload = {
  message?: unknown;
  error?: unknown;
  code?: unknown;
  details?: unknown;
  errors?: unknown;
  requestId?: unknown;
  request_id?: unknown;
};

export async function parseResponseBody(
  response: Response,
): Promise<Record<string, unknown> | undefined> {
  const contentType = response.headers.get("content-type") ?? "";
  if (!contentType.toLowerCase().includes("application/json")) {
    return undefined;
  }

  try {
    const parsed = await response.json();
    if (parsed && typeof parsed === "object") {
      return parsed as Record<string, unknown>;
    }
    return undefined;
  } catch {
    return undefined;
  }
}

export function normalizeApiError(
  response: Response,
  payload?: Record<string, unknown>,
): ApiError {
  const fallbackCode = response.status === 401 ? "unauthorized" : "request_failed";
  const basePayload: BackendErrorPayload =
    payload && typeof payload === "object" ? (payload as BackendErrorPayload) : {};

  const nestedError =
    basePayload.error && typeof basePayload.error === "object"
      ? (basePayload.error as Record<string, unknown>)
      : undefined;

  const messageCandidates = [
    basePayload.message,
    basePayload.error,
    nestedError?.message,
    nestedError?.detail,
    payload?.detail,
  ];
  const message = messageCandidates.find(
    (candidate): candidate is string => typeof candidate === "string" && candidate.length > 0,
  );

  const code =
    (typeof basePayload.code === "string" && basePayload.code) ||
    (typeof nestedError?.code === "string" && nestedError.code) ||
    fallbackCode;
  const requestId =
    typeof basePayload.requestId === "string"
      ? basePayload.requestId
      : typeof basePayload.request_id === "string"
        ? basePayload.request_id
        : response.headers.get("x-request-id") ?? undefined;

  const details: ApiErrorDetails = {
    ...basePayload,
    ...(nestedError ? { nestedError } : {}),
    ...(message ? { message } : {}),
    ...(basePayload.details !== undefined ? { details: basePayload.details } : {}),
    ...(basePayload.errors !== undefined ? { errors: basePayload.errors } : {}),
  };

  return new ApiError(response.status, code, details, requestId);
}
