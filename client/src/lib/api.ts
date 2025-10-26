type HttpMethod = 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH';

interface ApiRequestOptions {
  method: HttpMethod;
  path: string;
  body?: unknown;
}

const BASE_URL = '/api/v1'; // Base path from OpenAPI servers section

async function request<T>(options: ApiRequestOptions): Promise<T> {
  const { method, path, body } = options;
  const headers: HeadersInit = {
    'Content-Type': 'application/json',
  };

  const config: RequestInit = {
    method,
    headers,
  };

  if (body) {
    config.body = JSON.stringify(body);
  }

  const response = await fetch(`${BASE_URL}${path}`, config);

  if (!response.ok) {
    let errorData: any;
    try {
      errorData = await response.json();
    } catch {
      errorData = { message: response.statusText };
    }
    throw new Error(errorData.message || 'An unexpected error occurred.');
  }

  // Handle cases where response might be empty or not JSON
  const contentType = response.headers.get('content-type');
  if (contentType && contentType.includes('application/json')) {
    return response.json() as Promise<T>;
  }
  return {} as T; // Return an empty object if no JSON content is expected/found
}

export const api = {
  get: <T>(path: string) => request<T>({ method: 'GET', path }),
  post: <T>(path: string, body: unknown) => request<T>({ method: 'POST', path, body }),
  put: <T>(path: string, body: unknown) => request<T>({ method: 'PUT', path, body }),
  delete: <T>(path: string, body?: unknown) => request<T>({ method: 'DELETE', path, body }),
  patch: <T>(path: string, body: unknown) => request<T>({ method: 'PATCH', path, body }),
};