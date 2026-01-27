import * as React from 'react';
import { View, Image, TouchableOpacity, ScrollView, Alert } from 'react-native';
import { Controller, UseFormReturn } from 'react-hook-form';
import * as ImagePicker from 'expo-image-picker';
import { Text } from '@/components/ui/text';
import { Button } from '@/components/ui/button';
import { Plus, X, ImageIcon } from 'lucide-react-native';
import type { PropertyFormData } from '@/lib/feature/Property/types/property';
import { cn } from '@/lib/utils';
import { useUniwind } from 'uniwind';

interface ImagesStepProps {
    form: UseFormReturn<PropertyFormData>;
}

export function ImagesStep({ form }: ImagesStepProps) {
    const { control, formState: { errors }, watch, setValue } = form;
    const { theme } = useUniwind();
    const isDarkMode = theme === 'dark';

    const images = watch('images') || [];

    const pickImages = async () => {
        // Request permissions
        const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
        if (status !== 'granted') {
            Alert.alert('Permission Required', 'Please grant camera roll permissions to select images.');
            return;
        }

        const result = await ImagePicker.launchImageLibraryAsync({
            mediaTypes: ['images'],
            allowsMultipleSelection: true,
            quality: 0.8,
            selectionLimit: 10,
        });

        if (!result.canceled && result.assets.length > 0) {
            setValue('images', [...images, ...result.assets]);
        }
    };

    const removeImage = (index: number) => {
        const newImages = images.filter((_, i) => i !== index);
        setValue('images', newImages);
    };

    return (
        <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
            <View className="gap-5">
                {/* Header */}
                <View className="gap-1">
                    <Text className="text-sm font-medium">Property Images *</Text>
                    <Text className="text-xs text-muted-foreground">
                        Add photos of your property (max 10 images)
                    </Text>
                </View>

                {/* Image Grid */}
                <View className="flex-row flex-wrap gap-3">
                    {images.map((img, index) => (
                        <View
                            key={img.uri}
                            className="relative w-[30%] aspect-square rounded-xl overflow-hidden border border-border"
                        >
                            <Image
                                source={{ uri: img.uri }}
                                className="w-full h-full"
                                resizeMode="cover"
                            />
                            <TouchableOpacity
                                onPress={() => removeImage(index)}
                                className="absolute top-1 right-1 w-6 h-6 bg-destructive rounded-full items-center justify-center"
                            >
                                <X size={14} color="#fff" />
                            </TouchableOpacity>
                        </View>
                    ))}

                    {/* Add Image Button */}
                    {images.length && images.length < 10 ? (
                        <TouchableOpacity
                            onPress={pickImages}
                            className={cn(
                                "w-[30%] aspect-square rounded-xl border-2 border-dashed items-center justify-center gap-1",
                                isDarkMode ? "border-border bg-muted/20" : "border-border bg-muted/10"
                            )}
                        >
                            <Plus size={24} color={isDarkMode ? '#a3a3a3' : '#6b7280'} />
                            <Text className="text-xs text-muted-foreground">Add</Text>
                        </TouchableOpacity>
                    ) : null}
                </View>

                {/* Empty State */}
                {images.length === 0 && (
                    <TouchableOpacity
                        onPress={pickImages}
                        className={cn(
                            "items-center justify-center py-12 rounded-xl border-2 border-dashed",
                            isDarkMode ? "border-border bg-muted/20" : "border-border bg-muted/10"
                        )}
                    >
                        <ImageIcon size={48} color={isDarkMode ? '#525252' : '#9ca3af'} />
                        <Text className="text-muted-foreground mt-3">Tap to add images</Text>
                        <Text className="text-xs text-muted-foreground mt-1">
                            PNG, JPG up to 10 images
                        </Text>
                    </TouchableOpacity>
                )}

                {/* Error */}
                {errors.images && (
                    <Text className="text-destructive text-sm">{errors.images.message}</Text>
                )}
            </View>
        </ScrollView>
    );
}
