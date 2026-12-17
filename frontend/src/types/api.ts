export type Role = 'ADMIN' | 'FIELD_WORKER';

export type ExchangeDirection = 'GIVEN' | 'TAKEN';

export type ExchangeCategory =
  | 'CASH'
  | 'FOOD'
  | 'MEDICINE'
  | 'DOCUMENT'
  | 'EQUIPMENT'
  | 'OTHER';

export interface Worker {
  id: number;
  name: string;
  email: string;
  phone: string | null;
  role: Role;
  active: boolean;
  createdAt: string;
}

export interface WorkerRequest {
  name: string;
  email: string;
  phone?: string;
  role?: Role;
}

export interface Beneficiary {
  id: number;
  name: string;
  phone: string | null;
  address: string | null;
  villageOrArea: string | null;
  householdSize: number | null;
  notes: string | null;
  createdAt: string;
}

export interface BeneficiaryRequest {
  name: string;
  phone?: string;
  address?: string;
  villageOrArea?: string;
  householdSize?: number;
  notes?: string;
}

export interface ExchangeItem {
  id?: number;
  direction: ExchangeDirection;
  category: ExchangeCategory;
  itemName: string;
  quantity: number;
  unit: string;
  notes?: string;
}

export interface Visit {
  id: number;
  workerId: number;
  workerName: string;
  beneficiaryId: number;
  beneficiaryName: string;
  visitDate: string;
  purpose: string | null;
  remarks: string | null;
  locationText: string | null;
  exchanges: ExchangeItem[];
  createdAt: string;
}

export interface VisitRequest {
  workerId: number;
  beneficiaryId: number;
  visitDate?: string;
  purpose?: string;
  remarks?: string;
  locationText?: string;
  exchanges: ExchangeItem[];
}

export interface ExchangeSummary {
  direction: ExchangeDirection;
  category: ExchangeCategory;
  unit: string;
  totalQuantity: number;
  itemCount: number;
}
