export type LeadRequestType = 'purchase' | 'rent' | 'call' | 'details';

export interface CreateLeadRequest {
    property_id: number;
    request_type: LeadRequestType;
    message?: string;
}

export interface LeadResponse {
    id: number;
    user_id: number;
    user_name: string;
    property_id: number;
    property_title: string;
    request_type: LeadRequestType;
    message: string;
    status: string;
    assigned_agent_id: number;
    created_at: string;
}