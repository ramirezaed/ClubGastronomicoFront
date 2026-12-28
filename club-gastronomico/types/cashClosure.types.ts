export interface CashSummaryResponse {
  expected_amount: number;
  total_orders: number;
  period_start: string;
  last_closure_at: string | null;
}

export interface CashClosureEmployee {
  id: string;
  name: string;
  lastname: string;
  email: string;
}

export interface CashClosure {
  id: string;
  company_id: string;
  employee_id: string;
  employee?: CashClosureEmployee | null;
  expected_amount: number;
  declared_amount: number;
  difference: number;
  notes?: string;
  created_at: string;
}

export interface RegisterCashClosurePayload {
  declared_amount: number;
  notes?: string;
}

export interface CashClosuresResponse {
  data: CashClosure[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface CashClosuresParams {
  page?: number;
  limit?: number;
}
