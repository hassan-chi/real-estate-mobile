/**
 * Notification types for the real estate app
 */

export type NotificationType =
    | 'property_sold'
    | 'request_status'
    | 'new_property'
    | 'price_change'
    | 'general';

export interface Notification {
    id: number;
    notification_type: NotificationType;
    title: string;
    message: string;
    related_property_id: number | null;
    related_request_id: number | null;
    is_read: boolean;
    read_at: string | null;
    created_at: string;
}

/**
 * Extended paginated response with unread count
 */
export interface NotificationPaginatedResponse {
    items: Notification[];
    count: number;
    page: number;
    page_size: number;
    total_pages: number;
    unread_count: number;
}
