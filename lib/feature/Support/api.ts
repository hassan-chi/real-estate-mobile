import axiosInstance from '@/lib/core/api/client';
import { SupportItem } from './types/support';

export class SupportService {
    /**
     * Get all support items
     */
    static async getSupportItems(): Promise<SupportItem[]> {
        const response = await axiosInstance.get<SupportItem[]>('/support/');
        return response.data;
    }
}
