export type ValuationRequest = {
    city_name: string;
    property_type: string;
    bedrooms: number;
    bathrooms: number;
    area: number;
    amenities: string[];
    description?: string;
};

export type ValuationResponse = {
    estimated_price: number;
    price_range_low: number;
    price_range_high: number;
    confidence_score: number;
    reasoning: string;
    currency: string;
};

export type MortgageRequest = {
    property_price: number;
    down_payment: number;
    interest_rate: number;
    loan_term_years: number;
};

export type MortgageResponse = {
    monthly_payment: number;
    total_payment: number;
    total_interest: number;
    currency: string;
};
