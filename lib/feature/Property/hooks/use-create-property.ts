import { useMutation } from '@tanstack/react-query';
import { PropertyService } from '@/lib/feature/Property/api';
import type { CreatePropertyPayload, Property } from '@/lib/feature/Property/types/property';

export const useCreateProperty = () => {
    return useMutation<Property, any, CreatePropertyPayload>({
        mutationFn: (data: CreatePropertyPayload) => PropertyService.createProperty(data),
    });
};
