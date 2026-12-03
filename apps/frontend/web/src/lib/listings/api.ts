import type { ProductInput, SellerInput } from '@saudaro/api-contracts';
import type { ProductCard, ProductDetail, ProductDocument } from '@/lib/catalog/types';

/**
 * The signed-in seller's REST API on the gateway: store profile, listings and PDF documents. Every call sends the
 * access token; when it has expired the session is refreshed once and the call repeated.
 */
const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000';
const TOKEN_KEY = 'saudaro_access_token';

export const UNREACHABLE = 'Cannot reach the SAUDARO server. Make sure the backend is running.';

export interface FieldProblem {
  field: string;
  message: string;
}

export class ListingsError extends Error {
  readonly status: number;
  readonly code: string | undefined;
  readonly problems: FieldProblem[];
  constructor(message: string, status: number, code?: string, problems: FieldProblem[] = []) {
    super(message);
    this.name = 'ListingsError';
    this.status = status;
    this.code = code;
    this.problems = problems;
  }
}

export interface MyProduct extends ProductCard {
  status: 'draft' | 'active';
  createdAt: string;
}

export interface Seller {
  slug: string;
  name: string;
  city: string;
  countryName: string;
  countryCode: string;
  region: string;
  supplierType: string;
  about: string;
}

export type OwnerProduct = ProductDetail & { productType: string; subcategorySlug: string | null; attributes: Record<string, unknown> };

/** Refreshes the session; supplied by useAuth. */
export type Refresh = () => Promise<void>;

const token = () => {
  try {
    return localStorage.getItem(TOKEN_KEY);
  } catch {
    return null;
  }
};

async function toError(res: Response): Promise<ListingsError> {
  const body = (await res.json().catch(() => null)) as { error?: { code?: string; message?: string; details?: FieldProblem[] } } | null;
  const fallback = res.status === 401 ? 'Your session has ended. Sign in again.' : res.status >= 500 ? 'Something went wrong on our side. Try again in a moment.' : 'The request was not accepted.';
  return new ListingsError(body?.error?.message ?? fallback, res.status, body?.error?.code, body?.error?.details ?? []);
}

async function send(path: string, init: RequestInit, refresh: Refresh | undefined, attempt = 0): Promise<Response> {
  let res: Response;
  try {
    res = await fetch(`${API_URL}/rest${path}`, { ...init, headers: { ...init.headers, authorization: `Bearer ${token() ?? ''}` } });
  } catch {
    throw new ListingsError(UNREACHABLE, 0);
  }
  if (res.status === 401 && refresh && attempt === 0) {
    try {
      await refresh();
    } catch {
      throw await toError(res);
    }
    return send(path, init, refresh, 1);
  }
  if (!res.ok) throw await toError(res);
  return res;
}

const json = (body: unknown): RequestInit => ({ headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) });

export function listingsApi(refresh?: Refresh) {
  const call = async <T>(path: string, init: RequestInit): Promise<T> => (await (await send(path, init, refresh)).json()) as T;
  const callEmpty = async (path: string, init: RequestInit): Promise<void> => {
    await send(path, init, refresh);
  };
  return {
    seller: async () => (await call<{ seller: Seller | null }>('/me/seller', { method: 'GET' })).seller,
    saveSeller: (input: SellerInput) => call<Seller>('/me/seller', { method: 'PUT', ...json(input) }),
    myProducts: async () => (await call<{ items: MyProduct[] }>('/me/products', { method: 'GET' })).items,
    product: (slug: string) => call<OwnerProduct>(`/products/${encodeURIComponent(slug)}`, { method: 'GET' }),
    create: (input: ProductInput) => call<{ slug: string }>('/me/products', { method: 'POST', ...json(input) }),
    update: (slug: string, input: ProductInput) => call<{ slug: string }>(`/me/products/${encodeURIComponent(slug)}`, { method: 'PUT', ...json(input) }),
    setStatus: (slug: string, status: 'draft' | 'active') => callEmpty(`/me/products/${encodeURIComponent(slug)}/status`, { method: 'POST', ...json({ status }) }),
    remove: (slug: string) => callEmpty(`/me/products/${encodeURIComponent(slug)}`, { method: 'DELETE' }),
    /** Ends every session of the account on success, so the caller signs the user out afterwards. */
    changePassword: (input: { currentPassword: string; newPassword: string }) => callEmpty('/me/password', { method: 'POST', ...json(input) }),
    removeDocument: (slug: string, id: string) => callEmpty(`/me/products/${encodeURIComponent(slug)}/documents/${encodeURIComponent(id)}`, { method: 'DELETE' }),
    /** Sends the PDF as the raw request body; `onProgress` receives 0 to 100. */
    uploadDocument: (slug: string, file: File, kind: string, onProgress?: (percent: number) => void) =>
      uploadWithProgress(slug, file, kind, onProgress, refresh),
    /** Fetches a stored PDF with the access token and hands it to the browser as a download. */
    download: async (document: { id: string; name: string }) => {
      const res = await send(`/documents/${encodeURIComponent(document.id)}/file`, { method: 'GET' }, refresh);
      const url = URL.createObjectURL(await res.blob());
      const link = window.document.createElement('a');
      link.href = url;
      link.download = document.name;
      link.rel = 'noopener';
      window.document.body.append(link);
      link.click();
      link.remove();
      setTimeout(() => URL.revokeObjectURL(url), 10_000);
    },
  };
}

function uploadWithProgress(slug: string, file: File, kind: string, onProgress: ((percent: number) => void) | undefined, refresh: Refresh | undefined, attempt = 0): Promise<ProductDocument> {
  return new Promise((resolve, reject) => {
    const xhr = new XMLHttpRequest();
    xhr.open('POST', `${API_URL}/rest/me/products/${encodeURIComponent(slug)}/documents`);
    xhr.setRequestHeader('authorization', `Bearer ${token() ?? ''}`);
    xhr.setRequestHeader('content-type', 'application/pdf');
    xhr.setRequestHeader('x-file-name', encodeURIComponent(file.name));
    xhr.setRequestHeader('x-document-kind', kind);
    xhr.upload.onprogress = (event) => {
      if (event.lengthComputable) onProgress?.(Math.round((event.loaded / event.total) * 100));
    };
    xhr.onerror = () => reject(new ListingsError(UNREACHABLE, 0));
    xhr.onload = async () => {
      if (xhr.status === 401 && refresh && attempt === 0) {
        try {
          await refresh();
          resolve(await uploadWithProgress(slug, file, kind, onProgress, refresh, 1));
        } catch (error) {
          reject(error);
        }
        return;
      }
      let body: unknown = null;
      try {
        body = JSON.parse(xhr.responseText);
      } catch {
        // Not JSON: handled below.
      }
      if (xhr.status >= 200 && xhr.status < 300) {
        onProgress?.(100);
        resolve(body as ProductDocument);
        return;
      }
      const error = (body as { error?: { code?: string; message?: string; details?: FieldProblem[] } } | null)?.error;
      reject(new ListingsError(error?.message ?? 'The upload was not accepted.', xhr.status, error?.code, error?.details ?? []));
    };
    xhr.send(file);
  });
}
