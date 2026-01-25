export type PlanType = 'monthly' | 'yearly' | 'per_listing';

export interface SellerSubscription {
    id: string;
    seller_id: string;
    price: number;
    start_date: string;
    plan_type: PlanType;
    end_date: string;
    active: boolean;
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
    subscription: SellerSubscription | null;
    stats: SellerStats;
}
