import axiosInstance from '@/lib/core/api/client';
import { CreateLeadRequest, LeadResponse } from '@/lib/feature/Leads/types/lead';
import { PaginatedResponse } from '@/lib/shared/types/pagination';

export class LeadService {
    static async createLead(data: CreateLeadRequest): Promise<LeadResponse> {
        const response = await axiosInstance.post<LeadResponse>('/leads/', data);
        return response.data;
    }

    static async getMyLeads(params?: { page?: number; page_size?: number }): Promise<PaginatedResponse<LeadResponse>> {
        const response = await axiosInstance.get<PaginatedResponse<LeadResponse>>('/leads/my-requests', { params });
        return response.data;
    }
}
