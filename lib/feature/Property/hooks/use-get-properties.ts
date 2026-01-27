import { useInfiniteQuery } from '@tanstack/react-query';
import { PropertyService } from '@/lib/feature/Property/api';
import type { PropertyFilterParams } from '@/lib/feature/Property/types/property';

export const useGetProperties = (filters: PropertyFilterParams, search?: string) => {
    return useInfiniteQuery({
        queryKey: ['properties', filters, search],
        queryFn: ({ pageParam }) =>
            PropertyService.getProperties({ ...filters}, search),
        getNextPageParam: (lastPage) =>
            lastPage.page < lastPage.total_pages ? lastPage.page + 1 : undefined,
        initialPageParam: 1,
    });
};
