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

function extractErrorMessage(data: any, status?: number): string {
  if (data === null || data === undefined) return `API error ${status ?? ''}`.trim();
  if (typeof data === 'string') return data;
  if (typeof data.detail === 'string') return data.detail;
  if (Array.isArray(data.non_field_errors) && data.non_field_errors.length) {
    return data.non_field_errors.join(' ');
  }
  for (const key of Object.keys(data)) {
    const val = data[key];
    if (Array.isArray(val) && typeof val[0] === 'string') {
      return val[0];
    }
    if (typeof val === 'string') return val;
  }
  return `API error ${status ?? ''}`.trim();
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
    throw new Error(extractErrorMessage(errorData, res.status));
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
    throw new Error(extractErrorMessage(errorData, res.status));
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
  if (!res.ok) throw new Error(extractErrorMessage(data, res.status));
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
  if (!res.ok) throw new Error(extractErrorMessage(data, res.status));
  return data;
}

export async function apiAuthPatch<T>(path: string, body: object): Promise<T> {
  const res = await authMutate('PATCH', path, body);
  const data = await getResponseData(res).catch(e => ({ detail: e.message }));
  if (!res.ok) throw new Error(extractErrorMessage(data, res.status));
  return data;
}

export async function apiAuthPut<T>(path: string, body: object): Promise<T> {
  const res = await authMutate('PUT', path, body);
  const data = await getResponseData(res).catch(e => ({ detail: e.message }));
  if (!res.ok) throw new Error(extractErrorMessage(data, res.status));
  return data;
}

export async function apiAuthDelete(path: string): Promise<void> {
  const res = await authMutate('DELETE', path);
  if (!res.ok) {
    const data = await getResponseData(res).catch(e => ({ detail: e.message }));
    throw new Error(extractErrorMessage(data, res.status));
  }
}

export async function apiAuthPostFile<T>(path: string, body: FormData): Promise<T> {
  const res = await authMutate('POST', path, body);
  const data = await getResponseData(res).catch(e => ({ detail: e.message }));
  if (!res.ok) throw new Error(extractErrorMessage(data, res.status));
  return data;
}

export async function apiAuthPutFile<T>(path: string, body: FormData): Promise<T> {
  const res = await authMutate('PUT', path, body);
  const data = await getResponseData(res).catch(e => ({ detail: e.message }));
  if (!res.ok) throw new Error(extractErrorMessage(data, res.status));
  return data;
}

// fetch() can't report upload progress, which makes a slow/large video
// upload look frozen. XHR exposes progress events so the UI can show real
// percentage instead of an indefinite "Saving...".
export function apiAuthUploadWithProgress<T>(
  method: 'POST' | 'PUT',
  path: string,
  body: FormData,
  onProgress?: (percent: number) => void
): Promise<T> {
  return new Promise((resolve, reject) => {
    const xhr = new XMLHttpRequest();
    xhr.open(method, `${API_BASE}${path}`);
    const headers = authHeaders();
    Object.entries(headers).forEach(([k, v]) => xhr.setRequestHeader(k, v));

    if (xhr.upload && onProgress) {
      xhr.upload.onprogress = (e) => {
        if (e.lengthComputable) onProgress(Math.round((e.loaded / e.total) * 100));
      };
    }

    xhr.onload = async () => {
      if (xhr.status === 401) {
        const refreshed = await tryRefreshToken();
        if (refreshed) {
          try {
            resolve(await apiAuthUploadWithProgress<T>(method, path, body, onProgress));
          } catch (e) {
            reject(e);
          }
          return;
        }
        localStorage.removeItem('dunamis_access');
        localStorage.removeItem('dunamis_refresh');
        localStorage.removeItem('dunamis_user');
        if (typeof window !== 'undefined') window.location.href = '/dashboard/login';
        reject(new Error('Session expired'));
        return;
      }

      let data: any;
      try {
        data = JSON.parse(xhr.responseText);
      } catch {
        data = { detail: xhr.responseText };
      }
      if (xhr.status >= 200 && xhr.status < 300) {
        resolve(data);
      } else {
        reject(new Error(extractErrorMessage(data, xhr.status)));
      }
    };

    xhr.onerror = () => reject(new Error('Network error during upload'));
    xhr.send(body);
  });
}
