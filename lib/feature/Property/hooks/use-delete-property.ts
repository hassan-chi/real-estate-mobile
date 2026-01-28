import { useMutation, useQueryClient } from '@tanstack/react-query';
import { PropertyService } from '@/lib/feature/Property/api';

export const useDeleteProperty = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (id: number) => PropertyService.deleteProperty(id),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['my-properties'] });
            queryClient.invalidateQueries({ queryKey: ['properties'] });
        },
    });
};
