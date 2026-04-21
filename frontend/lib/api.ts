export const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000/api';

function authHeaders(): Record<string, string> {
  if (typeof window === 'undefined') return {};
  const token = localStorage.getItem('dunamis_access');
  return token ? { Authorization: `Bearer ${token}` } : {};
}

async function tryRefreshToken(): Promise<boolean> {
  const refresh = localStorage.getItem('dunamis_refresh');
  if (!refresh) return false;
  try {
    const res = await fetch(`${API_BASE}/auth/refresh/`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ refresh }),
    });
    if (!res.ok) return false;
    const data = await res.json();
    localStorage.setItem('dunamis_access', data.access);
    if (data.refresh) localStorage.setItem('dunamis_refresh', data.refresh);
    return true;
  } catch {
    return false;
  }
}

async function getResponseData(res: Response) {
  const contentType = res.headers.get('content-type');
  if (contentType && contentType.includes('application/json')) {
    return res.json();
  }
  const text = await res.text();
  throw new Error(`Server returned non-JSON response (${res.status}): ${text.slice(0, 100)}...`);
}

export async function apiFetch<T>(path: string): Promise<T> {
  const res = await fetch(`${API_BASE}${path}`);
  if (!res.ok) {
    const errorData = await getResponseData(res).catch(e => ({ detail: e.message }));
    throw new Error(errorData.detail || `API error ${res.status}`);
  }
  return res.json();
}

export async function apiAuthFetch<T>(path: string): Promise<T> {
  let res = await fetch(`${API_BASE}${path}`, {
    headers: { ...authHeaders() },
  });
  if (res.status === 401) {
    const refreshed = await tryRefreshToken();
    if (refreshed) {
      res = await fetch(`${API_BASE}${path}`, { headers: { ...authHeaders() } });
    } else {
      localStorage.removeItem('dunamis_access');
      localStorage.removeItem('dunamis_refresh');
      localStorage.removeItem('dunamis_user');
      if (typeof window !== 'undefined') window.location.href = '/dashboard/login';
      throw new Error('Session expired');
    }
  }
  if (!res.ok) {
    const errorData = await getResponseData(res).catch(e => ({ detail: e.message }));
    throw new Error(errorData.detail || `API error ${res.status}`);
  }
  return res.json();
}

export async function apiPost<T>(path: string, body: object): Promise<T> {
  const res = await fetch(`${API_BASE}${path}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
  const data = await getResponseData(res).catch(e => ({ detail: e.message }));
  if (!res.ok) throw new Error(data?.detail || JSON.stringify(data));
  return data;
}

async function authMutate(method: string, path: string, body?: any): Promise<Response> {
  const headers: Record<string, string> = { ...authHeaders() };
  
  const isFormData = body instanceof FormData;
  if (body !== undefined && !isFormData) {
    headers['Content-Type'] = 'application/json';
  }

  const fetchBody = isFormData ? body : (body !== undefined ? JSON.stringify(body) : undefined);

  let res = await fetch(`${API_BASE}${path}`, {
    method,
    headers,
    body: fetchBody,
  });

  if (res.status === 401) {
    const refreshed = await tryRefreshToken();
    if (refreshed) {
      const h: Record<string, string> = { ...authHeaders() };
      if (body !== undefined && !isFormData) h['Content-Type'] = 'application/json';
      res = await fetch(`${API_BASE}${path}`, {
        method,
        headers: h,
        body: fetchBody,
      });
    } else {
      localStorage.removeItem('dunamis_access');
      localStorage.removeItem('dunamis_refresh');
      localStorage.removeItem('dunamis_user');
      if (typeof window !== 'undefined') window.location.href = '/dashboard/login';
      throw new Error('Session expired');
    }
  }
  return res;
}

export async function apiAuthPost<T>(path: string, body: object): Promise<T> {
  const res = await authMutate('POST', path, body);
  const data = await getResponseData(res).catch(e => ({ detail: e.message }));
  if (!res.ok) throw new Error(data?.detail || JSON.stringify(data));
  return data;
}

export async function apiAuthPatch<T>(path: string, body: object): Promise<T> {
  const res = await authMutate('PATCH', path, body);
  const data = await getResponseData(res).catch(e => ({ detail: e.message }));
  if (!res.ok) throw new Error(data?.detail || JSON.stringify(data));
  return data;
}

export async function apiAuthPut<T>(path: string, body: object): Promise<T> {
  const res = await authMutate('PUT', path, body);
  const data = await getResponseData(res).catch(e => ({ detail: e.message }));
  if (!res.ok) throw new Error(data?.detail || JSON.stringify(data));
  return data;
}

export async function apiAuthDelete(path: string): Promise<void> {
  const res = await authMutate('DELETE', path);
  if (!res.ok) {
    const data = await getResponseData(res).catch(e => ({ detail: e.message }));
    throw new Error(data?.detail || `API error ${res.status}`);
  }
}

export async function apiAuthPostFile<T>(path: string, body: FormData): Promise<T> {
  const res = await authMutate('POST', path, body);
  const data = await getResponseData(res).catch(e => ({ detail: e.message }));
  if (!res.ok) throw new Error(data?.detail || JSON.stringify(data));
  return data;
}

export async function apiAuthPutFile<T>(path: string, body: FormData): Promise<T> {
  const res = await authMutate('PUT', path, body);
  const data = await getResponseData(res).catch(e => ({ detail: e.message }));
  if (!res.ok) throw new Error(data?.detail || JSON.stringify(data));
  return data;
}
