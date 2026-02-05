import { useQuery } from '@tanstack/react-query';
import { SupportService } from '../api';

/**
 * Hook to fetch support items
 */
export const useGetSupportItems = () => {
    return useQuery({
        queryKey: ['support'],
        queryFn: () => SupportService.getSupportItems(),
        staleTime: 10 * 60 * 1000, // 10 minutes
    });
};
