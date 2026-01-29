import { useInfiniteQuery } from '@tanstack/react-query';
import { LeadService } from '@/lib/feature/Leads/api';

export const useGetMyLeads = () => {
    return useInfiniteQuery({
        queryKey: ['my-leads'],
        queryFn: ({ pageParam = 1 }) => LeadService.getMyLeads({ page: pageParam, page_size: 10 }),
        initialPageParam: 1,
        getNextPageParam: (lastPage) => {
            if (lastPage.page < lastPage.total_pages) {
                return lastPage.page + 1;
            }
            return undefined;
        },
    });
};
