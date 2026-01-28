import { useMutation, useQueryClient } from '@tanstack/react-query';
import { PropertyService } from '@/lib/feature/Property/api';
import type { UpdatePropertyPayload } from '@/lib/feature/Property/types/property';

export const useUpdateProperty = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({ id, data }: { id: number; data: UpdatePropertyPayload }) =>
            PropertyService.updateProperty(id, data),
        onSuccess: (_, variables) => {
            // Invalidate related queries
            queryClient.invalidateQueries({ queryKey: ['my-properties'] });
            queryClient.invalidateQueries({ queryKey: ['property', variables.id] });
            queryClient.invalidateQueries({ queryKey: ['properties'] });
        },
    });
};
