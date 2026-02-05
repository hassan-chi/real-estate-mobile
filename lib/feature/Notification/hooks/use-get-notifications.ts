import { useInfiniteQuery } from '@tanstack/react-query';
import { NotificationService } from '../api';

export const useGetNotifications = () => {
    return useInfiniteQuery({
        queryKey: ['notifications'],
        queryFn: ({ pageParam = 1 }) =>
            NotificationService.getNotifications({ page: pageParam, page_size: 20 }),
        initialPageParam: 1,
        getNextPageParam: (lastPage) => {
            if (lastPage.page < lastPage.total_pages) {
                return lastPage.page + 1;
            }
            return undefined;
        },
    });
};
