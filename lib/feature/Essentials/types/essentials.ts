import { City, Country, Province } from '@/lib/feature/User/types/auth';

export type Currency = {
    id: number;
    name: string;
    code: string;
};

export type Amenity = {
    id: number;
    name: string;
    icon: string;
};

export type EssentialsResponse = {
    country: Country[];
    province: Province[];
    city: City[];
    currency: Currency[];
    property_type: string[];
    listing_type: string[];
};

export type LocationSearchResult = {
    city_id: number;
    city_name: string;
    province_id: number;
    province_name: string;
    display_name: string;
};

export type { Country, Province, City };
