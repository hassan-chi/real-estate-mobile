import axiosInstance from '@/lib/core/api/client';
import { Ad, AdPosition } from './types/ad';

export class AdsService {
    /**
     * Get active advertisements for a specific position
     */
    static async getAdsByPosition(position: AdPosition): Promise<Ad[]> {
        const response = await axiosInstance.get<Ad[]>(`/ads/${position}`);
        return response.data;
    }
}
