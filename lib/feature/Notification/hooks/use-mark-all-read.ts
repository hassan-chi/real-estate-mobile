import { useMutation, useQueryClient } from '@tanstack/react-query';
import { NotificationService } from '../api';

export const useMarkAllRead = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: () => NotificationService.markAllAsRead(),
        onSuccess: () => {
            // Invalidate notifications query to refetch with updated read status
            queryClient.invalidateQueries({ queryKey: ['notifications'] });
            queryClient.invalidateQueries({ queryKey: ['unread-notifications-count'] });
            queryClient.invalidateQueries({ queryKey: ['user'] });
        },
    });
};
