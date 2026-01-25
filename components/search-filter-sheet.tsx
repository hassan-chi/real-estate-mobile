import React, { useCallback, useMemo, useRef, useState } from 'react';
import { View, ScrollView, TouchableOpacity, TextInput } from 'react-native';
import {
    BottomSheetBackdrop,
    BottomSheetModal,
    BottomSheetScrollView,
} from '@gorhom/bottom-sheet';
import { Text } from '@/components/ui/text';
import { Button } from '@/components/ui/button';
import { X, Filter } from 'lucide-react-native';
import { useUniwind } from 'uniwind';
import { cn } from '@/lib/utils';
import { ProvinceSelect, CitySelect } from '@/lib/feature/Essentials/components';

export type SearchFilters = {
    province_id?: number;
    city_id?: number;
    type?: 'rent' | 'sale';
    min_price?: string;
    max_price?: string;
    bedrooms?: number; // 0 for Any
    amenities?: string[];
};

type SearchFilterSheetProps = {
    onApply: (filters: SearchFilters) => void;
    initialFilters?: SearchFilters;
    trigger?: React.ReactNode;
};

const BEDROOM_OPTIONS = [0, 1, 2, 3, 4];
const AMENITIES_OPTIONS = ['Parking', 'Wifi', 'Pool', 'Gym', 'Balcony', 'Garden'];

export function SearchFilterSheet({ onApply, initialFilters, trigger }: SearchFilterSheetProps) {
    const bottomSheetModalRef = useRef<BottomSheetModal>(null);
    const snapPoints = useMemo(() => ['90%'], []);
    const { theme } = useUniwind();
    const isDarkMode = theme === 'dark';

    const [filters, setFilters] = useState<SearchFilters>(initialFilters || { type: 'rent', bedrooms: 0 });

    const handlePresentModalPress = useCallback(() => {
        bottomSheetModalRef.current?.present();
    }, []);

    const handleReset = useCallback(() => {
        setFilters({ type: 'rent', bedrooms: 0 });
    }, []);

    const handleApply = useCallback(() => {
        onApply(filters);
        bottomSheetModalRef.current?.dismiss();
    }, [filters, onApply]);

    const updateFilter = (key: keyof SearchFilters, value: any) => {
        setFilters((prev) => ({ ...prev, [key]: value }));
    };

    const toggleAmenity = (amenity: string) => {
        setFilters((prev) => {
            const current = prev.amenities || [];
            const newAmenities = current.includes(amenity)
                ? current.filter((a) => a !== amenity)
                : [...current, amenity];
            return { ...prev, amenities: newAmenities };
        });
    };

    const renderBackdrop = useCallback(
        (props: any) => (
            <BottomSheetBackdrop
                {...props}
                disappearsOnIndex={-1}
                appearsOnIndex={0}
                opacity={0.5}
            />
        ),
        []
    );

    return (
        <>
            <TouchableOpacity onPress={handlePresentModalPress}>
                {trigger || (
                    <View className="bg-muted/10 p-2 rounded-full border border-border">
                        <Filter size={20} color={isDarkMode ? '#ffffff' : '#000000'} />
                    </View>
                )}
            </TouchableOpacity>

            <BottomSheetModal
                ref={bottomSheetModalRef}
                index={0}
                snapPoints={snapPoints}
                backdropComponent={renderBackdrop}
                backgroundStyle={{ backgroundColor: isDarkMode ? '#171717' : '#ffffff' }}
                handleIndicatorStyle={{ backgroundColor: isDarkMode ? '#525252' : '#e5e5e5' }}
                enablePanDownToClose
            >
                <View className="flex-1">
                    {/* Header */}
                    <View className="flex-row items-center justify-between border-b border-border px-4 py-3">
                        <Text className="text-lg font-semibold">Filters</Text>
                        <TouchableOpacity onPress={() => bottomSheetModalRef.current?.dismiss()}>
                            <X color={isDarkMode ? '#ffffff' : '#000000'} size={24} />
                        </TouchableOpacity>
                    </View>

                    <BottomSheetScrollView contentContainerStyle={{ padding: 16, gap: 24 }}>
                        {/* Type (Rent/Sale) */}
                        <View className="gap-3">
                            <Text className="text-base font-medium">Type</Text>
                            <View className="flex-row gap-3">
                                {['rent', 'sale'].map((type) => {
                                    const isSelected = filters.type === type;
                                    return (
                                        <TouchableOpacity
                                            key={type}
                                            onPress={() => updateFilter('type', type)}
                                            className={cn(
                                                "flex-1 py-3 items-center rounded-lg border",
                                                isSelected
                                                    ? "bg-primary border-primary"
                                                    : "bg-card border-border"
                                            )}
                                        >
                                            <Text className={cn("font-medium capitalize", isSelected ? "text-primary-foreground" : "text-foreground")}>
                                                {type}
                                            </Text>
                                        </TouchableOpacity>
                                    )
                                })}
                            </View>
                        </View>

                        {/* Location */}
                        <View className="gap-4">
                            <Text className="text-base font-medium">Location</Text>
                            <ProvinceSelect
                                value={filters.province_id}
                                onValueChange={(val) => updateFilter('province_id', val)}
                            />
                            <CitySelect
                                value={filters.city_id}
                                onValueChange={(val) => updateFilter('city_id', val)}
                            />
                        </View>

                        {/* Price Range */}
                        <View className="gap-3">
                            <Text className="text-base font-medium">Price Range</Text>
                            <View className="flex-row gap-3">
                                <View className="flex-1 gap-1.5">
                                    <Text className="text-xs text-muted-foreground">Min Price</Text>
                                    <TextInput
                                        placeholder="0"
                                        keyboardType="numeric"
                                        value={filters.min_price}
                                        onChangeText={(text) => updateFilter('min_price', text)}
                                        className={cn(
                                            "h-10 rounded-md border px-3 bg-background",
                                            isDarkMode ? "border-input text-foreground" : "border-input text-foreground"
                                        )}
                                        placeholderTextColor={isDarkMode ? "#525252" : "#9ca3af"}
                                    />
                                </View>
                                <View className="flex-1 gap-1.5">
                                    <Text className="text-xs text-muted-foreground">Max Price</Text>
                                    <TextInput
                                        placeholder="Any"
                                        keyboardType="numeric"
                                        value={filters.max_price}
                                        onChangeText={(text) => updateFilter('max_price', text)}
                                        className={cn(
                                            "h-10 rounded-md border px-3 bg-background",
                                            isDarkMode ? "border-input text-foreground" : "border-input text-foreground"
                                        )}
                                        placeholderTextColor={isDarkMode ? "#525252" : "#9ca3af"}
                                    />
                                </View>
                            </View>
                        </View>

                        {/* Bedrooms */}
                        <View className="gap-3">
                            <Text className="text-base font-medium">Bedrooms</Text>
                            <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 8 }}>
                                {BEDROOM_OPTIONS.map((num) => {
                                    const isSelected = (filters.bedrooms === num);
                                    return (
                                        <TouchableOpacity
                                            key={num}
                                            onPress={() => updateFilter('bedrooms', num)}
                                            className={cn(
                                                "w-12 h-12 rounded-full items-center justify-center border",
                                                isSelected
                                                    ? "bg-primary border-primary"
                                                    : "bg-card border-border"
                                            )}
                                        >
                                            <Text className={cn(isSelected ? "text-primary-foreground font-semibold" : "text-foreground")}>
                                                {num === 0 ? 'Any' : num === 4 ? '4+' : num}
                                            </Text>
                                        </TouchableOpacity>
                                    )
                                })}
                            </ScrollView>
                        </View>

                        {/* Amenities */}
                        <View className="gap-3">
                            <Text className="text-base font-medium">Amenities</Text>
                            <View className="flex-row flex-wrap gap-2">
                                {AMENITIES_OPTIONS.map((amenity) => {
                                    const isSelected = filters.amenities?.includes(amenity);
                                    return (
                                        <TouchableOpacity
                                            key={amenity}
                                            onPress={() => toggleAmenity(amenity)}
                                            className={cn(
                                                "px-4 py-2 rounded-full border",
                                                isSelected
                                                    ? "bg-primary/10 border-primary"
                                                    : "bg-card border-border"
                                            )}
                                        >
                                            <Text className={cn("text-sm", isSelected ? "text-primary font-medium" : "text-foreground")}>
                                                {amenity}
                                            </Text>
                                        </TouchableOpacity>
                                    )
                                })}
                            </View>
                        </View>

                    </BottomSheetScrollView>

                    {/* Footer Actions */}
                    <View className="border-t border-border p-4 gap-3 bg-background">
                        <Button onPress={handleApply}>
                            <Text>Show Results</Text>
                        </Button>
                        <Button variant="ghost" onPress={handleReset}>
                            <Text className="text-muted-foreground">Reset Filters</Text>
                        </Button>
                    </View>
                </View>
            </BottomSheetModal>
        </>
    );
}
