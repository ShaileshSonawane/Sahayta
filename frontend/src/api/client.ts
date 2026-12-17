import type {
  Beneficiary,
  BeneficiaryRequest,
  ExchangeSummary,
  Visit,
  VisitRequest,
  Worker,
  WorkerRequest,
} from '../types/api';

const BASE_URL = import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:8080';

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`${BASE_URL}${path}`, {
    headers: {
      'Content-Type': 'application/json',
      ...(init?.headers ?? {}),
    },
    ...init,
  });

  if (!res.ok) {
    let message = `Request failed (${res.status})`;
    try {
      const body = await res.json();
      if (body?.message) {
        message = body.details
          ? `${body.message}: ${Object.values(body.details).join(', ')}`
          : body.message;
      }
    } catch {
      // ignore non-JSON error body
    }
    throw new Error(message);
  }

  return res.json() as Promise<T>;
}

export const api = {
  // Workers
  listWorkers: () => request<Worker[]>('/api/workers'),
  createWorker: (data: WorkerRequest) =>
    request<Worker>('/api/workers', { method: 'POST', body: JSON.stringify(data) }),

  // Beneficiaries
  listBeneficiaries: (search?: string) => {
    const query = search?.trim() ? `?search=${encodeURIComponent(search.trim())}` : '';
    return request<Beneficiary[]>(`/api/beneficiaries${query}`);
  },
  createBeneficiary: (data: BeneficiaryRequest) =>
    request<Beneficiary>('/api/beneficiaries', { method: 'POST', body: JSON.stringify(data) }),
  updateBeneficiary: (id: number, data: BeneficiaryRequest) =>
    request<Beneficiary>(`/api/beneficiaries/${id}`, { method: 'PUT', body: JSON.stringify(data) }),

  // Visits
  listVisits: (params?: { workerId?: number; beneficiaryId?: number }) => {
    const sp = new URLSearchParams();
    if (params?.workerId) sp.set('workerId', String(params.workerId));
    if (params?.beneficiaryId) sp.set('beneficiaryId', String(params.beneficiaryId));
    const qs = sp.toString();
    return request<Visit[]>(`/api/visits${qs ? `?${qs}` : ''}`);
  },
  logVisit: (data: VisitRequest) =>
    request<Visit>('/api/visits', { method: 'POST', body: JSON.stringify(data) }),

  // Reports
  getSummary: () => request<ExchangeSummary[]>('/api/reports/summary'),
};
