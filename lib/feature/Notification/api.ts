import axiosInstance from '@/lib/core/api/client';
import { Notification, NotificationPaginatedResponse } from './types/notification';

export interface GetNotificationsParams {
    page?: number;
    page_size?: number;
}

export class NotificationService {
    /**
     * Get paginated notifications for the authenticated user
     */
    static async getNotifications(params?: GetNotificationsParams): Promise<NotificationPaginatedResponse> {
        const response = await axiosInstance.get<NotificationPaginatedResponse>('/notifications/', { params });
        return response.data;
    }

    /**
     * Mark a single notification as read
     */
    static async markAsRead(notificationId: number): Promise<Notification> {
        const response = await axiosInstance.post<Notification>(`/notifications/mark-read/${notificationId}`);
        return response.data;
    }

    /**
     * Mark all notifications as read
     */
    static async markAllAsRead(): Promise<void> {
        await axiosInstance.post('/notifications/mark-all-read');
    }
}
