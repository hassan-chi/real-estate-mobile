import axiosInstance from '@/lib/core/api/client';
import { Amenity, EssentialsResponse, LocationSearchResult } from '@/lib/feature/Essentials/types/essentials';

export class EssentialsService {
    static async getEssentials(): Promise<EssentialsResponse> {
        const res = await axiosInstance.get(`/essentials`);
        return res.data;
    }
    static async getAmenities(): Promise<Amenity[]> {
        const res = await axiosInstance.get(`/amenities/`);
        return res.data;
    }

    static async searchLocations(query: string): Promise<LocationSearchResult[]> {
        const res = await axiosInstance.get(`/essentials/search`, { params: { query } });
        return res.data;
    }
}
