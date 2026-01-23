import axiosInstance from '@/lib/core/api/client';
import { EssentialsResponse } from '@/lib/feature/Essentials/types/essentials';

export class EssentialsService {
    static async getEssentials(): Promise<EssentialsResponse> {
        const res = await axiosInstance.get(`/essentials`);
        return res.data;
    }
}
