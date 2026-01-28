import axiosInstance from '@/lib/core/api/client';
import type { CreatePropertyPayload, Property, PropertyFilterParams, PropertyListItem, UpdatePropertyPayload, PropertyImage } from '@/lib/feature/Property/types/property';
import type { PaginatedResponse } from '@/lib/shared/types/pagination';
import type { ImagePickerAsset } from 'expo-image-picker';

export class PropertyService {
    static async getProperties(params: PropertyFilterParams, search?: string): Promise<PaginatedResponse<PropertyListItem>> {
        const res = await axiosInstance.get('/property/', { params: { ...params, search } });
        return res.data;
    }

    static async getMyProperties(params?: { page?: number; page_size?: number }): Promise<PaginatedResponse<PropertyListItem>> {
        const res = await axiosInstance.get('/property/myproperty', { params });
        return res.data;
    }

    static async getRecentProperties(): Promise<PropertyListItem[]> {
        const res = await axiosInstance.get('/property/recent');
        return res.data;
    }

    static async getPropertyById(id: string | number): Promise<PropertyListItem> {
        const res = await axiosInstance.get(`/property/${id}`);
        return res.data;
    }

    static async deleteProperty(id: number): Promise<void> {
        await axiosInstance.delete(`/property/${id}`);
    }

    static async updateProperty(id: number, data: UpdatePropertyPayload): Promise<PropertyListItem> {
        const res = await axiosInstance.put(`/property/${id}`, data);
        return res.data;
    }

    // Image Management
    static async addPropertyImages(propertyId: number, images: ImagePickerAsset[], startOrder: number = 0): Promise<PropertyImage[]> {
        const formData = new FormData();

        images.forEach((img, index) => {
            formData.append('images', {
                uri: img.uri,
                type: img.mimeType || 'image/jpeg',
                name: img.fileName || `image_${Date.now()}_${index}.jpg`,
            } as any);
            formData.append('order', String(startOrder + index));
        });

        const res = await axiosInstance.post(`/property/${propertyId}/images`, formData, {
            headers: { 'Content-Type': 'multipart/form-data' },
        });
        return res.data;
    }

    static async reorderPropertyImage(propertyId: number, imageId: number, newPosition: number): Promise<PropertyImage> {
        const res = await axiosInstance.patch(`/property/${propertyId}/images/reorder`, {
            image_id: imageId,
            new_position: newPosition,
        });
        return res.data;
    }

    static async setPropertyImageCover(propertyId: number, imageId: number): Promise<PropertyImage> {
        const res = await axiosInstance.patch(`/property/${propertyId}/images/${imageId}/set-cover`);
        return res.data;
    }

    static async deletePropertyImage(propertyId: number, imageId: number): Promise<void> {
        await axiosInstance.delete(`/property/${propertyId}/images/${imageId}`);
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
