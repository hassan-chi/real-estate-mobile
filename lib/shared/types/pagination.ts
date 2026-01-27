/**
 * Generic paginated response type for API responses
 */
export type PaginatedResponse<T> = {
    items: T[];
    count: number;
    page: number;
    page_size: number;
    total_pages: number;
};
