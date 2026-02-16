import { useQuery } from '@tanstack/react-query';
import { EssentialsService } from '../api';

export const useSearchLocations = (query: string) => {
    return useQuery({
        queryKey: ['location-search', query],
        queryFn: () => EssentialsService.searchLocations(query),
        enabled: query.length >= 2,
        staleTime: 1000 * 60 * 5, // 5 mins
    });
};
