import { useInfiniteQuery } from '@tanstack/react-query';
import { PropertyService } from '@/lib/feature/Property/api';

export const useGetMyProperties = () => {
    return useInfiniteQuery({
        queryKey: ['my-properties'],
        queryFn: ({ pageParam }) =>
            PropertyService.getMyProperties({ page: pageParam, page_size: 10 }),
        getNextPageParam: (lastPage) =>
            lastPage.page < lastPage.total_pages ? lastPage.page + 1 : undefined,
        initialPageParam: 1,
    });
};
