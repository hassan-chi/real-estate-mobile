import * as React from 'react';
import { useCallback, useMemo, useRef, useState } from 'react';
import { View, TouchableOpacity, ScrollView, Image } from 'react-native';
import {
    BottomSheetBackdrop,
    BottomSheetModal,
    BottomSheetView,
} from '@gorhom/bottom-sheet';
import { Check, ChevronDown } from 'lucide-react-native';
import { Text } from '@/components/ui/text';
import { Button } from '@/components/ui/button';
import { useUniwind } from 'uniwind';
import { cn } from '@/lib/utils';
import { useAmenities } from '../hooks/use-amenity';
import { MEDIA_URL } from '@/lib/core/config/constants';

type AmenitySelectorProps = {
    value?: number[];
    onValueChange?: (amenityIds: number[]) => void;
    placeholder?: string;
    label?: string;
    required?: boolean;
    error?: string;
};

export function AmenitySelector({
    value,
    onValueChange,
    placeholder = 'Select amenities',
    label = 'Amenities',
    required = false,
    error,
}: AmenitySelectorProps) {
    const bottomSheetRef = useRef<BottomSheetModal>(null);
    const { data: essentials } = useAmenities();
    const { theme } = useUniwind();
    const isDarkMode = theme === 'dark';

    const [selectedIds, setSelectedIds] = useState<number[]>(value || []);

    // Sync external value - compare array contents to prevent infinite loop
    React.useEffect(() => {
        const newValue = value || [];
        const isSame = newValue.length === selectedIds.length &&
            newValue.every((id, index) => id === selectedIds[index]);
        if (!isSame) {
            setSelectedIds(newValue);
        }
    }, [value]);

    const snapPoints = useMemo(() => ['60%'], []);

    const handleToggle = useCallback((amenityId: number) => {
        setSelectedIds((prev) => {
            if (prev.includes(amenityId)) {
                return prev.filter((id) => id !== amenityId);
            }
            return [...prev, amenityId];
        });
    }, []);

    const handleConfirm = useCallback(() => {
        onValueChange?.(selectedIds);
        bottomSheetRef.current?.dismiss();
    }, [selectedIds, onValueChange]);

    const getDisplayText = (): string => {
        if (!selectedIds.length) return placeholder;
        const names = essentials
            ?.filter((a) => selectedIds.includes(a.id))
            .map((a) => a.name);
        return names?.join(', ') || placeholder;
    };

    return (
        <>
            <View>
                {label && (
                    <Text
                        className={cn(
                            "mb-2 text-sm font-medium text-left",
                            error ? 'text-destructive' : 'text-foreground'
                        )}
                    >
                        {label}
                        {required && <Text className="text-foreground"> *</Text>}
                    </Text>
                )}
                <TouchableOpacity
                    onPress={() => bottomSheetRef.current?.present()}
                    className={cn(
                        "flex-row items-center justify-between rounded-md border px-3 py-2.5",
                        error
                            ? 'border-destructive bg-destructive/5'
                            : 'border-input bg-background'
                    )}
                >
                    <Text
                        className={cn(
                            "flex-1 text-sm text-left px-1",
                            selectedIds.length === 0
                                ? 'text-muted-foreground'
                                : 'text-foreground'
                        )}
                        numberOfLines={1}
                    >
                        {getDisplayText()}
                    </Text>
                    <ChevronDown color={error ? '#ef4444' : (isDarkMode ? '#a3a3a3' : '#6b7280')} size={16} />
                </TouchableOpacity>
                {error && (
                    <Text className="text-destructive text-sm mt-1.5">{error}</Text>
                )}
            </View>

            <BottomSheetModal
                ref={bottomSheetRef}
                index={0}
                snapPoints={snapPoints}
                backgroundStyle={{
                    backgroundColor: isDarkMode ? '#171717' : '#ffffff',
                }}
                handleIndicatorStyle={{
                    backgroundColor: isDarkMode ? '#525252' : '#e5e5e5',
                }}
                backdropComponent={(props) => (
                    <BottomSheetBackdrop {...props} pressBehavior="close" opacity={0.5} />
                )}
            >
                <BottomSheetView className="flex-1 px-4 pb-6">
                    {/* Header */}
                    <View className="border-b border-border pb-4 mb-4">
                        <Text className="text-center font-semibold text-lg">Select Amenities</Text>
                    </View>

                    {/* Amenities Grid */}
                    <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
                        <View className="flex-row flex-wrap gap-2">
                            {essentials?.map((amenity) => {
                                const isSelected = selectedIds.includes(amenity.id);
                                return (
                                    <TouchableOpacity
                                        key={amenity.id}
                                        onPress={() => handleToggle(amenity.id)}
                                        className={cn(
                                            "flex-row items-center gap-2 px-4 py-2.5 rounded-full border",
                                            isSelected
                                                ? "bg-primary/10 border-primary"
                                                : "bg-card border-border"
                                        )}
                                    >
                                        {isSelected && <Check size={14} color={isDarkMode ? '#a3a3a3' : '#6b7280'} />}
                                        <Text
                                            className={cn(
                                                "text-sm",
                                                isSelected ? "text-primary font-medium" : "text-foreground"
                                            )}
                                        >
                                            {amenity.name}
                                        </Text>

                                        {
                                            amenity.icon && (
                                                <Image
                                                    source={{ uri: MEDIA_URL + amenity.icon }}
                                                    className="w-5 h-5"
                                                    resizeMode="contain"

                                                />
                                            )
                                        }
                                    </TouchableOpacity>
                                );
                            })}
                        </View>
                    </ScrollView>

                    {/* Confirm Button */}
                    <View className="pt-4 border-t border-border mt-4">
                        <Button onPress={handleConfirm}>
                            <Text>Confirm ({selectedIds.length} selected)</Text>
                        </Button>
                    </View>
                </BottomSheetView>
            </BottomSheetModal>
        </>
    );
}
