import { useMutation, useQueryClient } from '@tanstack/react-query';
import { PropertyService } from '@/lib/feature/Property/api';
import type { ImagePickerAsset } from 'expo-image-picker';

export const useAddPropertyImages = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({ propertyId, images, startOrder }: { propertyId: number; images: ImagePickerAsset[]; startOrder?: number }) =>
            PropertyService.addPropertyImages(propertyId, images, startOrder),
        onSuccess: (_, variables) => {
            queryClient.invalidateQueries({ queryKey: ['property', variables.propertyId] });
        },
    });
};

export const useReorderPropertyImage = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({ propertyId, imageId, newPosition }: { propertyId: number; imageId: number; newPosition: number }) =>
            PropertyService.reorderPropertyImage(propertyId, imageId, newPosition),
        onSuccess: (_, variables) => {
            queryClient.invalidateQueries({ queryKey: ['property', variables.propertyId] });
        },
    });
};

export const useSetPropertyImageCover = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({ propertyId, imageId }: { propertyId: number; imageId: number }) =>
            PropertyService.setPropertyImageCover(propertyId, imageId),
        onSuccess: (_, variables) => {
            queryClient.invalidateQueries({ queryKey: ['property', variables.propertyId] });
        },
    });
};

export const useDeletePropertyImage = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({ propertyId, imageId }: { propertyId: number; imageId: number }) =>
            PropertyService.deletePropertyImage(propertyId, imageId),
        onSuccess: (_, variables) => {
            queryClient.invalidateQueries({ queryKey: ['property', variables.propertyId] });
        },
    });
};

