export class HttpError extends Error {
  status: number;
  data: unknown;

  constructor(message: string, status: number, data?: unknown) {
    super(message);
    this.name = "HttpError";
    this.status = status;
    this.data = data;
  }
}

type RequestOptions = Omit<RequestInit, "body"> & {
  data?: unknown;
};

async function request<T>(url: string, options: RequestOptions = {}): Promise<T> {
  const { data, headers, ...init } = options;

  const response = await fetch(url, {
    ...init,
    headers: {
      ...(data !== undefined ? { "Content-Type": "application/json" } : {}),
      ...headers,
    },
    body: data !== undefined ? JSON.stringify(data) : undefined,
  });

  const result = (await response.json().catch(() => null)) as
    | { error?: string }
    | null;

  if (!response.ok) {
    throw new HttpError(result?.error ?? "请求失败，请稍后重试。", response.status, result);
  }

  return result as T;
}

export const http = {
  get<T>(url: string, options?: RequestOptions) {
    return request<T>(url, { ...options, method: "GET" });
  },
  post<T>(url: string, data?: unknown, options?: RequestOptions) {
    return request<T>(url, { ...options, method: "POST", data });
  },
  put<T>(url: string, data?: unknown, options?: RequestOptions) {
    return request<T>(url, { ...options, method: "PUT", data });
  },
  patch<T>(url: string, data?: unknown, options?: RequestOptions) {
    return request<T>(url, { ...options, method: "PATCH", data });
  },
  delete<T>(url: string, options?: RequestOptions) {
    return request<T>(url, { ...options, method: "DELETE" });
  },
};
