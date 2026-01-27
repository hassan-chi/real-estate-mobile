import axiosInstance from '@/lib/core/api/client';
import type { CreatePropertyPayload, Property, PropertyFilterParams, PropertyListItem } from '@/lib/feature/Property/types/property';
import type { PaginatedResponse } from '@/lib/shared/types/pagination';

export class PropertyService {
    static async getProperties(params: PropertyFilterParams, search?: string): Promise<PaginatedResponse<PropertyListItem>> {
        const res = await axiosInstance.get('/property/', { params: { ...params, search } });
        return res.data;
    }

    static async getPropertyById(id: string | number): Promise<PropertyListItem> {
        const res = await axiosInstance.get(`/property/${id}`);
        return res.data;
    }

    static async createProperty(data: CreatePropertyPayload): Promise<Property> {
        const formData = new FormData();

        // Add text/numeric fields
        Object.entries(data).forEach(([key, value]) => {
            if (key === 'images') return; // Handle separately
            if (key === 'amenity_ids' && Array.isArray(value)) {
                // Send as comma-separated string: amenity_ids=1,2,3
                formData.append('amenity_ids', (value as number[]).join(','));
            } else {
                formData.append(key, String(value));
            }
        });

        // Add images as multipart files
        data.images.forEach((img) => {
            formData.append('images', {
                uri: img.uri,
                type: img.mimeType || 'image/jpeg',
                name: img.fileName || `image_${Date.now()}.jpg`,
            } as any);
        });

        const res = await axiosInstance.post('/property/', formData, {
            headers: { 'Content-Type': 'multipart/form-data' },
        });
        return res.data;
    }
}
