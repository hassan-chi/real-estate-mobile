import { useQuery } from '@tanstack/react-query';
import { NotificationService } from '../api';

/**
 * Simple hook to get just the unread notification count
 * Uses a minimal fetch (page_size: 1) since we only need the unread_count field
 */
export const useUnreadCount = (enabled: boolean = true) => {
    return useQuery({
        queryKey: ['unread-notifications-count'],
        queryFn: async () => {
            const response = await NotificationService.getNotifications({ page: 1, page_size: 1 });
            return response.unread_count;
        },
        enabled,
        staleTime: 30000, // 30 seconds
        refetchInterval: 60000, // Refetch every minute
    });
};
