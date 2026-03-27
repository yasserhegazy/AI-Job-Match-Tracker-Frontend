export type RequestOptions = {
  method?: string;
  body?: unknown;
  headers?: Record<string, string>;
  auth?: boolean;
  signal?: AbortSignal;
};

export type ServiceRequestOptions = Pick<RequestOptions, "signal">;
