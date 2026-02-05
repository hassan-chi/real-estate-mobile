import { useQuery } from '@tanstack/react-query';
import { AdsService } from '../api';
import { AdPosition } from '../types/ad';

/**
 * Hook to fetch ads for a specific position
 */
export const useGetAds = (position: AdPosition) => {
    return useQuery({
        queryKey: ['ads', position],
        queryFn: () => AdsService.getAdsByPosition(position),
        staleTime: 5 * 60 * 1000, // 5 minutes
    });
};
