import { useQuery } from '@tanstack/react-query';
import { PropertyService } from '@/lib/feature/Property/api';

export const useGetProperty = (id: string | number) => {
    return useQuery({
        queryKey: ['property', id],
        queryFn: () => PropertyService.getPropertyById(id),
        enabled: !!id,
    });
};
