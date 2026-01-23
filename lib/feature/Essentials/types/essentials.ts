import { City, Country, Province } from '@/lib/feature/User/types/auth';

export type EssentialsResponse = {
    country: Country[];
    province: Province[];
    city: City[];
};

export type { Country, Province, City };
