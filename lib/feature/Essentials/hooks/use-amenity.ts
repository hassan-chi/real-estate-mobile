import { useQuery } from '@tanstack/react-query';
import { EssentialsService } from '@/lib/feature/Essentials/api';

export const useAmenities = () => {
    return useQuery({
        queryKey: ['amenities'],
        queryFn: () => EssentialsService.getAmenities(),
        staleTime: 1000 * 60 * 60, // 1 hour - amenities data doesn't change frequently
    });
};
