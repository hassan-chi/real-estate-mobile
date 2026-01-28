import { useQuery } from '@tanstack/react-query';
import { PropertyService } from '@/lib/feature/Property/api';
import type { PropertyListItem } from '@/lib/feature/Property/types/property';

export const useRecentProperties = () => {
    return useQuery<PropertyListItem[], Error>({
        queryKey: ['recent-properties'],
        queryFn: () => PropertyService.getRecentProperties(),
    });
};
