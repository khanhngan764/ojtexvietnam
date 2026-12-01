import type {
  FacilityBranch,
  NewsArticle,
  ProductItem,
  TeamMember,
} from '../data/ojitextData';

export type InquiryStatus = 'Mới tiếp nhận' | 'Đang tư vấn' | 'Đã báo giá';

export interface InquiryRecord {
  id: string;
  code: string;
  fullName: string;
  company: string;
  email: string;
  phone: string;
  branchId: string;
  branchName: string;
  productInterest: string;
  monthlyVolume: string;
  message: string;
  status: InquiryStatus;
  createdAt: string;
}

export interface PublicOverviewResponse {
  products: ProductItem[];
  news: NewsArticle[];
  team: TeamMember[];
  branches: FacilityBranch[];
}

export interface AdminDashboardResponse extends PublicOverviewResponse {
  stats: {
    productsCount: number;
    newsCount: number;
    teamCount: number;
    branchesCount: number;
    totalInquiries: number;
    newInquiries: number;
  };
  inquiries: InquiryRecord[];
}

export interface AuthStatusResponse {
  setupRequired: boolean;
  envManaged: boolean;
}

export interface AuthSessionResponse {
  token: string;
  expiresAt: number;
}

async function requestJson<T>(url: string, options: RequestInit = {}): Promise<T> {
  const res = await fetch(url, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers || {}),
    },
  });

  const data = (await res.json().catch(() => ({}))) as Record<string, unknown>;
  if (!res.ok) {
    const message =
      typeof data.error === 'string' ? data.error : 'Không thể kết nối tới máy chủ API.';
    throw new Error(message);
  }
  return data as T;
}

function authHeaders(token: string): HeadersInit {
  return {
    Authorization: `Bearer ${token}`,
  };
}

// --- Public API ---

export function fetchPublicOverview(): Promise<PublicOverviewResponse> {
  return requestJson<PublicOverviewResponse>('/api/public/overview');
}

export function submitPublicInquiry(payload: {
  fullName: string;
  company: string;
  email: string;
  phone: string;
  branchId: string;
  productInterest: string;
  monthlyVolume: string;
  message: string;
}): Promise<{ inquiry: { code: string; branchName: string; createdAt: string } }> {
  return requestJson('/api/public/inquiries', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

// --- Admin Auth API ---

export function fetchAdminAuthStatus(): Promise<AuthStatusResponse> {
  return requestJson<AuthStatusResponse>('/api/admin/auth/status');
}

export function setupInitialAdmin(password: string): Promise<AuthSessionResponse> {
  return requestJson<AuthSessionResponse>('/api/admin/auth/setup', {
    method: 'POST',
    body: JSON.stringify({ password }),
  });
}

export function loginAdmin(password: string): Promise<AuthSessionResponse> {
  return requestJson<AuthSessionResponse>('/api/admin/auth/login', {
    method: 'POST',
    body: JSON.stringify({ password }),
  });
}

// --- Protected Admin CMS API ---

export function fetchAdminDashboard(token: string): Promise<AdminDashboardResponse> {
  return requestJson<AdminDashboardResponse>('/api/admin/dashboard', {
    headers: authHeaders(token),
  });
}

export function updateInquiryStatus(
  token: string,
  id: string,
  status: InquiryStatus
): Promise<{ inquiry: InquiryRecord }> {
  return requestJson(`/api/admin/inquiries/${encodeURIComponent(id)}`, {
    method: 'PATCH',
    headers: authHeaders(token),
    body: JSON.stringify({ status }),
  });
}

export function deleteInquiry(token: string, id: string): Promise<{ deleted: boolean }> {
  return requestJson(`/api/admin/inquiries/${encodeURIComponent(id)}`, {
    method: 'DELETE',
    headers: authHeaders(token),
  });
}

export function createProduct(
  token: string,
  payload: Omit<ProductItem, 'id'>
): Promise<{ product: ProductItem }> {
  return requestJson('/api/admin/products', {
    method: 'POST',
    headers: authHeaders(token),
    body: JSON.stringify(payload),
  });
}

export function updateProduct(
  token: string,
  id: string,
  payload: Partial<ProductItem>
): Promise<{ product: ProductItem }> {
  return requestJson(`/api/admin/products/${encodeURIComponent(id)}`, {
    method: 'PUT',
    headers: authHeaders(token),
    body: JSON.stringify(payload),
  });
}

export function deleteProduct(token: string, id: string): Promise<{ deleted: boolean }> {
  return requestJson(`/api/admin/products/${encodeURIComponent(id)}`, {
    method: 'DELETE',
    headers: authHeaders(token),
  });
}

export function createNewsArticle(
  token: string,
  payload: {
    title: string;
    category: NewsArticle['category'];
    date: string;
    readTime: string;
    excerpt: string;
    image?: string;
    contentText: string;
  }
): Promise<{ article: NewsArticle }> {
  return requestJson('/api/admin/news', {
    method: 'POST',
    headers: authHeaders(token),
    body: JSON.stringify(payload),
  });
}

export function updateNewsArticle(
  token: string,
  id: string,
  payload: {
    title?: string;
    category?: NewsArticle['category'];
    date?: string;
    readTime?: string;
    excerpt?: string;
    image?: string;
    contentText?: string;
  }
): Promise<{ article: NewsArticle }> {
  return requestJson(`/api/admin/news/${encodeURIComponent(id)}`, {
    method: 'PUT',
    headers: authHeaders(token),
    body: JSON.stringify(payload),
  });
}

export function deleteNewsArticle(token: string, id: string): Promise<{ deleted: boolean }> {
  return requestJson(`/api/admin/news/${encodeURIComponent(id)}`, {
    method: 'DELETE',
    headers: authHeaders(token),
  });
}

export function createTeamMember(
  token: string,
  payload: Omit<TeamMember, 'id' | 'initials'> & { initials?: string }
): Promise<{ member: TeamMember }> {
  return requestJson('/api/admin/team', {
    method: 'POST',
    headers: authHeaders(token),
    body: JSON.stringify(payload),
  });
}

export function deleteTeamMember(token: string, id: string): Promise<{ deleted: boolean }> {
  return requestJson(`/api/admin/team/${encodeURIComponent(id)}`, {
    method: 'DELETE',
    headers: authHeaders(token),
  });
}

export function updateFacilityBranch(
  token: string,
  id: string,
  payload: Partial<FacilityBranch>
): Promise<{ branch: FacilityBranch }> {
  return requestJson(`/api/admin/branches/${encodeURIComponent(id)}`, {
    method: 'PUT',
    headers: authHeaders(token),
    body: JSON.stringify(payload),
  });
}
