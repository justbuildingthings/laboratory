const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? "";

/**
 * A failed request. `problem` holds the parsed body when the server answered with
 * `application/problem+json` (RFC 9457), otherwise it is null.
 */
export interface ProblemDetail {
  type: string;
  title: string;
  status: number;
  detail: string;
  instance?: string;
}

export class ApiError extends Error {
  constructor(
    message: string,
    public readonly status: number,
    public readonly problem: ProblemDetail | null = null,
  ) {
    super(message);
    this.name = "ApiError";
  }
}

/** The server's own problem `detail` when there is one, otherwise the error's message. */
export function apiErrorMessage(err: unknown): string {
  return err instanceof ApiError ? (err.problem?.detail ?? err.message) : String(err);
}

async function toApiError(response: Response): Promise<ApiError> {
  const contentType = response.headers.get("content-type") ?? "";
  if (contentType.includes("application/problem+json")) {
    try {
      const problem = (await response.json()) as ProblemDetail;
      return new ApiError(problem.detail || problem.title, response.status, problem);
    } catch {
      // The body claimed to be a problem but was not parseable as one; use the generic error.
    }
  }
  return new ApiError(`Request failed with status ${response.status}`, response.status);
}

/** Every request goes through here, so headers and error handling live in one place. */
async function request<T>(
  method: string,
  path: string,
  body?: unknown,
  signal?: AbortSignal,
): Promise<T> {
  const init: RequestInit = { method };
  if (signal) init.signal = signal;
  if (body !== undefined) {
    init.headers = { "Content-Type": "application/json" };
    init.body = JSON.stringify(body);
  }
  const response = await fetch(`${API_BASE_URL}${path}`, init);
  if (!response.ok) {
    throw await toApiError(response);
  }
  if (response.status === 204) {
    return undefined as T;
  }
  return (await response.json()) as T;
}

export function apiGet<T>(path: string, signal?: AbortSignal): Promise<T> {
  return request<T>("GET", path, undefined, signal);
}

export function apiPost<T>(path: string, body?: unknown): Promise<T> {
  return request<T>("POST", path, body);
}

export function apiPut<T>(path: string, body?: unknown): Promise<T> {
  return request<T>("PUT", path, body);
}

/** Changes part of a resource: fields left out of `body` stay as they are. */
export function apiPatch<T>(path: string, body?: unknown): Promise<T> {
  return request<T>("PATCH", path, body);
}
