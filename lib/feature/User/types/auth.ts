import { z } from 'zod';
import { isValidNumber, CountryCode } from 'react-native-phone-entry';
import type { UserSubscription } from './seller';

// Zod schema for phone login validation
export const phoneLoginSchema = z.object({
  phoneNumber: z.string().min(1, 'Phone number is required'),
  countryCode: z.custom<CountryCode>(),
});

export type PhoneLoginFormData = z.infer<typeof phoneLoginSchema>;

// Zod schema for complete profile validation
export const completeProfileSchema = z.object({
  username: z.string().min(3, 'Username must be at least 3 characters'),
  email: z.email('Invalid email format').optional().or(z.literal('')),
  country_id: z.number().positive('Country is required'),
  province_id: z.number().positive('Province is required'),
  city_id: z.number().positive('City is required'),
});

export type CompleteProfileFormData = z.infer<typeof completeProfileSchema>;

type User = {
  id: number;
  username: string;
  phone: string;
  email: string;
  role: 'user' | 'seller' | 'agent' | 'admin';
  is_verified: boolean;
  profile_completed: boolean;
  country: Country;
  province: Province;
  city: City;
  unread_notification_count: number;
  subscription: UserSubscription | null;
  total_properties: number;
  total_sold_properties: number;
  total_rented_properties: number;
  total_active_listings: number;
  avatar: string | null;
};

type LoginPayload = {
  phone_number: string;
};

type LoginResponse = {
  token: string;
};

type VerifyPayload = {
  token: string;
  code: string;
};

type VerifyResponse = {
  token: string;
  user_id: number;
};

type CompleteProfilePayload = {
  username: string
  email?: string
  country_id: number
  province_id: number
  city_id: number
};

type Country = {
  id: number;
  name: string;
};

type Province = {
  id: number;
  name: string;
};

type City = {
  id: number;
  name: string;
  region_id: number;
};

export type {
  User,
  LoginPayload,
  LoginResponse,
  VerifyPayload,
  VerifyResponse,
  City,
  Country,
  Province,
  CompleteProfilePayload,
  UpdateProfilePayload
};

// Zod schema for update profile validation
export const updateProfileSchema = z.object({
  username: z.string()
    .min(3, 'Username must be at least 3 characters')
    .max(30, 'Username must be at most 30 characters')
    .regex(/^[a-zA-Z0-9_.]+$/, 'Letters, numbers, underscore, and dot only')
    .optional(),
  email: z.string().email('Invalid email format').optional().or(z.literal('')),
  country_id: z.number().positive('Country is required').optional(),
  province_id: z.number().positive('Province is required').optional(),
  city_id: z.number().positive('City is required').optional(),
});

export type UpdateProfileFormData = z.infer<typeof updateProfileSchema>;

type UpdateProfilePayload = {
  username?: string;
  email?: string;
  country_id?: number;
  province_id?: number;
  city_id?: number;
};
