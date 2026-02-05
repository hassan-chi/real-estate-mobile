export type PlanType = 'monthly' | 'yearly' | 'perlisting';

export interface UserSubscription {
    id: number;
    start_date: string;
    end_date: string;
    active: boolean;
    created_at: string;
    price: number;
    plan: PlanType;
    listing_credits: number;
    used_credits: number;
    remaining_credits: number;
}

export interface SellerStats {
    active_listings: number;
    total_views: number;
    properties_sold: number;
}

export interface SellerProfile {
    isSeller: boolean;
    isVerified: boolean;
    memberSince: string;
    subscription: UserSubscription | null;
    stats: SellerStats;
}
