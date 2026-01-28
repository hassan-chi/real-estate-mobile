import { z } from 'zod';
import type { ImagePickerAsset } from 'expo-image-picker';

// ==========================================
// Property Types
// ==========================================

export type Currency = {
    id: number;
    name: string;
    code: string;
    symbol: string;
};

export type Amenity = {
    id: number;
    name: string;
    icon?: string;
};

// ==========================================
// Property List API Response Types
// ==========================================

export type PropertyImage = {
    id: number;
    url: string;
    is_cover: boolean;
    order: number;
};

export type PropertyListItem = {
    id: number;
    title: string;
    description: string;
    property_type: 'apartment' | 'house' | 'villa' | 'land' | 'commercial';
    listing_type: 'sale' | 'rent';
    price: number;
    currency: Currency;
    province: string;
    province_id: number;
    city: string;
    city_id: number;
    latitude: number;
    longitude: number;
    bedrooms: number;
    bathrooms: number;
    area: number;
    restrooms: number;
    balconies: number;
    furnished: boolean;
    amenities: Amenity[];
    images: PropertyImage[];
};

export type PropertyFilterParams = {
    province_id?: number;
    city_id?: number;
    listing_type?: 'sale' | 'rent';
    min_price?: number;
    max_price?: number;
    bedrooms?: number;
    amenities?: number[];
};

export type Property = {
    id: string;
    title: string;
    description: string;
    property_type: string;
    listing_type: string;
    price: number;
    currency: Currency;
    province_id: number;
    city_id: number;
    longitude: number;
    latitude: number;
    bedrooms: number;
    bathrooms: number;
    area: number;
    amenities: Amenity[];
    images: string[];
    created_at: string;
    updated_at: string;
};

// ==========================================
// Create Property Payload
// ==========================================

export type CreatePropertyPayload = {
    title: string;
    description: string;
    property_type: string;
    listing_type: string;
    price: number;
    currency_id: number;
    province_id: number;
    city_id: number;
    longitude: number;
    latitude: number;
    bedrooms: number;
    bathrooms: number;
    area: number;
    amenity_ids: number[];
    images: ImagePickerAsset[];
};

export type UpdatePropertyPayload = {
    title: string;
    description: string;
    property_type: string;
    listing_type: string;
    price: number;
    currency_id: number;
    province_id: number;
    city_id: number;
    longitude: number;
    latitude: number;
    bedrooms: number;
    bathrooms: number;
    restrooms: number;
    balconies: number;
    furnished: boolean;
    area: number;
    amenity_ids: number[];
};

// ==========================================
// Form State
// ==========================================

export type PropertyFormData = {
    title: string;
    description: string;
    property_type: string;
    listing_type: string;
    price: number;
    currency_id: number;
    province_id: number;
    city_id: number;
    longitude: number;
    latitude: number;
    bedrooms: number;
    bathrooms: number;
    area: number;
    restrooms: number;
    balconies: number;
    furnished?: boolean;
    amenity_ids: number[];
    images: ImagePickerAsset[];
};

// ==========================================
// Zod Validation Schemas
// ==========================================

// Step 1: Basic Information
export const basicInfoSchema = z.object({
    title: z.string().min(3, 'Title must be at least 3 characters'),
    description: z.string().min(1, 'Description is required'),
    property_type: z.string().min(1, 'Property type is required'),
    listing_type: z.string().min(1, 'Listing type is required'),
});

// Step 2: Pricing
export const pricingSchema = z.object({
    price: z.number().positive('Price must be greater than 0'),
    currency_id: z.number().positive('Currency is required'),
});

// Step 3: Location
export const locationSchema = z.object({
    province_id: z.number().positive('Province is required'),
    city_id: z.number().positive('City is required'),
});

// Step 4: Property Details
export const detailsSchema = z.object({
    bedrooms: z.number().min(0, 'Bedrooms must be 0 or more'),
    bathrooms: z.number().min(0, 'Bathrooms must be 0 or more'),
    area: z.number().positive('Area must be greater than 0'),
    restrooms: z.number().min(0, 'Restrooms must be 0 or more'),
    balconies: z.number().min(0, 'Balconies must be 0 or more'),
    furnished: z.boolean().optional().default(false),
    amenity_ids: z.array(z.number()),
});

// Step 5: Map Location
export const mapLocationSchema = z.object({
    latitude: z.number(),
    longitude: z.number(),
});

// Step 6: Images
export const imagesSchema = z.object({
    images: z.array(z.any()).min(1, 'At least one image is required'),
});

// Complete schema for final validation
export const createPropertySchema = basicInfoSchema
    .merge(pricingSchema)
    .merge(locationSchema)
    .merge(detailsSchema)
    .merge(mapLocationSchema)
    .merge(imagesSchema);

export type BasicInfoFormData = z.infer<typeof basicInfoSchema>;
export type PricingFormData = z.infer<typeof pricingSchema>;
export type LocationFormData = z.infer<typeof locationSchema>;
export type DetailsFormData = z.infer<typeof detailsSchema>;
export type MapLocationFormData = z.infer<typeof mapLocationSchema>;
export type ImagesFormData = z.infer<typeof imagesSchema>;
