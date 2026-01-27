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

export type { Country, Province, City };
