export interface CreatePlanRequestPayload {
  phone?: string;
  email: string;
  message?: string;
}

export interface PlanRequestResponse {
  id: string;
  company_id: string;
  owner_id: string;
  contact_phone?: string;
  contact_email: string;
  message: string;
  status: string;
  created_at: string;
}

export interface PlanRequestListItem extends PlanRequestResponse {
  owner: {
    id: string;
    name: string;
    lastname: string;
    email: string;
  } | null;
  company: {
    id: string;
    name: string;
    phone?: string;
    subscription_plan: {
      id: string;
      name: string;
    } | null;
  } | null;
}
