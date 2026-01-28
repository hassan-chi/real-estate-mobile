import React, { useState, useCallback } from 'react';
import { View, Image, TouchableOpacity, Alert, ActivityIndicator } from 'react-native';
import DraggableFlatList, { ScaleDecorator, RenderItemParams } from 'react-native-draggable-flatlist';
import { Text } from '@/components/ui/text';
import { useUniwind } from 'uniwind';
import { cn } from '@/lib/utils';
import { Plus, Trash2, Star, GripVertical } from 'lucide-react-native';
import * as ImagePicker from 'expo-image-picker';
import { MEDIA_URL } from '@/lib/core/config/constants';
import { useAddPropertyImages, useReorderPropertyImage, useDeletePropertyImage, useSetPropertyImageCover } from '@/lib/feature/Property/hooks/use-property-images';
import type { PropertyImage } from '@/lib/feature/Property/types/property';
import { Toast } from 'toastify-react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';

interface PropertyImagesTabProps {
    propertyId: number;
    images: PropertyImage[];
    onImagesChange?: () => void;
}

export function PropertyImagesTab({ propertyId, images, onImagesChange }: PropertyImagesTabProps) {
    const { theme } = useUniwind();
    const isDarkMode = theme === 'dark';

    const addImages = useAddPropertyImages();
    const reorderImage = useReorderPropertyImage();
    const deleteImage = useDeletePropertyImage();
    const setCoverImage = useSetPropertyImageCover();

    const [localImages, setLocalImages] = useState<PropertyImage[]>(
        [...images].sort((a, b) => a.order - b.order)
    );
    const [deletingIds, setDeletingIds] = useState<Set<number>>(new Set());

    // Sync with parent images
    React.useEffect(() => {
        setLocalImages([...images].sort((a, b) => a.order - b.order));
    }, [images]);

    const handleAddImages = async () => {
        try {
            const result = await ImagePicker.launchImageLibraryAsync({
                mediaTypes: ['images'],
                allowsMultipleSelection: true,
                quality: 0.8,
            });

            if (!result.canceled && result.assets.length > 0) {
                const maxOrder = localImages.length > 0
                    ? Math.max(...localImages.map(img => img.order)) + 1
                    : 0;

                addImages.mutate(
                    { propertyId, images: result.assets, startOrder: maxOrder },
                    {
                        onSuccess: () => {
                            Toast.success('Images added successfully');
                            onImagesChange?.();
                        },
                        onError: () => {
                            Toast.error('Failed to add images');
                        },
                    }
                );
            }
        } catch (error) {
            Toast.error('Error selecting images');
        }
    };

    const handleDeleteImage = (imageId: number) => {
        Alert.alert(
            'Delete Image',
            'Are you sure you want to delete this image?',
            [
                { text: 'Cancel', style: 'cancel' },
                {
                    text: 'Delete',
                    style: 'destructive',
                    onPress: () => {
                        setDeletingIds(prev => new Set(prev).add(imageId));
                        deleteImage.mutate(
                            { propertyId, imageId },
                            {
                                onSuccess: () => {
                                    setLocalImages(prev => prev.filter(img => img.id !== imageId));
                                    setDeletingIds(prev => {
                                        const next = new Set(prev);
                                        next.delete(imageId);
                                        return next;
                                    });
                                    Toast.success('Image deleted');
                                    onImagesChange?.();
                                },
                                onError: () => {
                                    setDeletingIds(prev => {
                                        const next = new Set(prev);
                                        next.delete(imageId);
                                        return next;
                                    });
                                    Toast.error('Failed to delete image');
                                },
                            }
                        );
                    },
                },
            ]
        );
    };

    const handleSetCover = (imageId: number) => {
        setCoverImage.mutate(
            { propertyId, imageId },
            {
                onSuccess: () => {
                    setLocalImages(prev =>
                        prev.map(img => ({
                            ...img,
                            is_cover: img.id === imageId,
                        }))
                    );
                    Toast.success('Cover image updated');
                    onImagesChange?.();
                },
                onError: () => {
                    Toast.error('Failed to update cover image');
                },
            }
        );
    };

    const handleDragEnd = useCallback(({ data }: { data: PropertyImage[] }) => {
        setLocalImages(data);

        // Update order for each image that changed position
        data.forEach((img, index) => {
            if (img.order !== index) {
                reorderImage.mutate(
                    { propertyId, imageId: img.id, newPosition: index },
                    {
                        onSuccess: () => onImagesChange?.(),
                    }
                );
            }
        });
    }, [propertyId, reorderImage, onImagesChange]);

    const renderItem = useCallback(({ item, drag, isActive }: RenderItemParams<PropertyImage>) => {
        const isDeleting = deletingIds.has(item.id);

        return (
            <ScaleDecorator>
                <TouchableOpacity
                    onLongPress={drag}
                    disabled={isActive || isDeleting}
                    className={cn(
                        "flex-row items-center p-3 mb-2 rounded-xl border",
                        isActive
                            ? "bg-primary/10 border-primary"
                            : isDarkMode
                                ? "bg-muted/10 border-border"
                                : "bg-white border-gray-200",
                        isDeleting && "opacity-50"
                    )}
                >
                    {/* Drag Handle */}
                    <View className="mr-3">
                        <GripVertical size={20} color={isDarkMode ? '#525252' : '#9ca3af'} />
                    </View>

                    {/* Image Thumbnail */}
                    <Image
                        source={{ uri: MEDIA_URL + item.url }}
                        className="w-16 h-16 rounded-lg"
                        resizeMode="cover"
                    />

                    {/* Image Info */}
                    <View className="flex-1 ml-3">
                        <Text className="text-foreground font-medium" numberOfLines={1}>
                            Image #{item.order + 1}
                        </Text>
                        {item.is_cover && (
                            <View className="flex-row items-center gap-1 mt-1">
                                <Star size={12} color="#f59e0b" fill="#f59e0b" />
                                <Text className="text-xs text-amber-500 font-medium">Cover Image</Text>
                            </View>
                        )}
                    </View>

                    {/* Actions */}
                    <View className="flex-row items-center gap-2">
                        {!item.is_cover && (
                            <TouchableOpacity
                                onPress={() => handleSetCover(item.id)}
                                disabled={isDeleting || setCoverImage.isPending}
                                className={cn(
                                    "w-9 h-9 rounded-full items-center justify-center",
                                    isDarkMode ? "bg-amber-500/20" : "bg-amber-50"
                                )}
                            >
                                <Star size={16} color="#f59e0b" />
                            </TouchableOpacity>
                        )}
                        <TouchableOpacity
                            onPress={() => handleDeleteImage(item.id)}
                            disabled={isDeleting}
                            className={cn(
                                "w-9 h-9 rounded-full items-center justify-center",
                                isDarkMode ? "bg-destructive/20" : "bg-red-50"
                            )}
                        >
                            {isDeleting ? (
                                <ActivityIndicator size="small" color="#ef4444" />
                            ) : (
                                <Trash2 size={16} color="#ef4444" />
                            )}
                        </TouchableOpacity>
                    </View>
                </TouchableOpacity>
            </ScaleDecorator>
        );
    }, [isDarkMode, deletingIds, setCoverImage.isPending]);

    return (
        <GestureHandlerRootView style={{ flex: 1 }}>
            <View className="flex-1 p-4">
                {/* Header */}
                <View className="flex-row items-center justify-between mb-4">
                    <View>
                        <Text className="text-lg font-bold">Property Images</Text>
                        <Text className="text-sm text-muted-foreground">
                            Drag to reorder • Tap star to set cover
                        </Text>
                    </View>
                    <TouchableOpacity
                        onPress={handleAddImages}
                        disabled={addImages.isPending}
                        className={cn(
                            "flex-row items-center gap-2 px-4 py-2 rounded-xl",
                            isDarkMode ? "bg-primary/20" : "bg-primary/10"
                        )}
                    >
                        {addImages.isPending ? (
                            <ActivityIndicator size="small" color={isDarkMode ? '#60a5fa' : '#2563eb'} />
                        ) : (
                            <Plus size={18} color={isDarkMode ? '#60a5fa' : '#2563eb'} />
                        )}
                        <Text className="text-primary font-semibold">Add</Text>
                    </TouchableOpacity>
                </View>

                {/* Images List */}
                {localImages.length === 0 ? (
                    <View className="flex-1 items-center justify-center py-20">
                        <Text className="text-muted-foreground text-lg mb-2">No images yet</Text>
                        <Text className="text-muted-foreground text-sm text-center px-8">
                            Add images to showcase your property
                        </Text>
                    </View>
                ) : (
                    <DraggableFlatList
                        data={localImages}
                        keyExtractor={(item) => item.id.toString()}
                        renderItem={renderItem}
                        onDragEnd={handleDragEnd}
                        containerStyle={{ flex: 1 }}
                        showsVerticalScrollIndicator={false}
                    />
                )}
            </View>
        </GestureHandlerRootView>
    );
}
