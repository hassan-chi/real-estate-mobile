import { useQuery } from '@tanstack/react-query';
import { EssentialsService } from '@/lib/feature/Essentials/api';

export const useEssentials = () => {
    return useQuery({
        queryKey: ['essentials'],
        queryFn: () => EssentialsService.getEssentials(),
        staleTime: 1000 * 60 * 60, // 1 hour - essentials data doesn't change frequently
    });
};
