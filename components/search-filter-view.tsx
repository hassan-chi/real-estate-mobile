import React, { useState, useEffect } from 'react';
import { View, ScrollView, TouchableOpacity, TextInput } from 'react-native';
import { Text } from '@/components/ui/text';
import { Button } from '@/components/ui/button';
import { Search, MapPin } from 'lucide-react-native';
import { useUniwind } from 'uniwind';
import { cn } from '@/lib/utils';
import { AmenitySelector } from '@/lib/feature/Essentials/components/amenity-selector';
import type { SearchFilters } from '@/app/(app)/(tabs)/search';
import { useEssentials } from '@/lib/feature/Essentials/hooks/use-essentials';


type SearchFilterViewProps = {
    onApply: (filters: SearchFilters) => void;
    initialFilters: SearchFilters;
    onLocationClick: () => void;
    totalCount?: number;
};

export const SearchFilterView = ({ initialFilters, onApply, onLocationClick, totalCount }: SearchFilterViewProps) => {
    const { theme } = useUniwind();
    const isDarkMode = theme === 'dark';
    const { data: essentials } = useEssentials();

    // State
    const [filters, setFilters] = useState<SearchFilters>(initialFilters);
    const [locationLabel, setLocationLabel] = useState<string>('');

    // Update local state when initialFilters change
    useEffect(() => {
        setFilters(initialFilters);
    }, [initialFilters]);

    // Update location label whenever filters change
    useEffect(() => {
        if (filters.city_id && filters.province_id && essentials) {
            const province = essentials.province.find(p => p.id === filters.province_id);
            const city = essentials.city.find(c => c.id === filters.city_id);
            if (province && city) {
                setLocationLabel(`${city.name}, ${province.name}`);
            }
        } else if (!filters.city_id && !filters.province_id) {
            setLocationLabel('');
        }
    }, [filters.city_id, filters.province_id, essentials]);


    const updateFilter = (key: keyof SearchFilters, value: any) => {
        setFilters(prev => ({ ...prev, [key]: value }));
    };

    const handleApply = () => {
        onApply(filters);
    };

    const handleReset = () => {
        setFilters({ listing_type: 'sale' });
        setLocationLabel('');
        // onApply({ listing_type: 'sale' }); // Removed to prevent redirect
    };

    // Helper for Bedroom Selector
    const BedroomSelector = () => (
        <View className="gap-3">
            <Text className="text-base font-medium">Bedrooms</Text>
            <View className="flex-row bg-muted/10 p-1 rounded-xl border border-border">
                {[0, 1, 2, 3, 4, 5].map((num) => {
                    const isSelected = (filters.bedrooms || 0) === num;
                    return (
                        <TouchableOpacity
                            key={num}
                            onPress={() => updateFilter('bedrooms', num)}
                            className={cn(
                                "flex-1 py-2 items-center justify-center rounded-lg",
                                isSelected ? "bg-background shadow-sm" : ""
                            )}
                        >
                            <Text className={cn("font-medium", isSelected ? "text-primary" : "text-muted-foreground")}>
                                {num === 0 ? 'Any' : num === 5 ? '5+' : num}
                            </Text>
                        </TouchableOpacity>
                    );
                })}
            </View>
        </View>
    );

    const isSearchDisabled = !filters.city_id;

    return (
        <View className="flex-1 bg-background">
            <ScrollView className="flex-1" contentContainerStyle={{ padding: 16, paddingBottom: 120 }}>
                {/* Location Trigger */}
                <TouchableOpacity
                    onPress={onLocationClick}
                    className="flex-row items-center bg-muted/10 border border-border rounded-xl px-4 py-3 mb-6"
                >
                    <Search size={20} color={isDarkMode ? "#525252" : "#9ca3af"} className="mr-3 mr" />
                    <Text className={cn("text-base flex-1 p-2", locationLabel ? "text-foreground font-medium" : "text-muted-foreground")}>
                        {locationLabel || "Search location..."}
                    </Text>
                    <MapPin size={18} color={isDarkMode ? "#525252" : "#9ca3af"} className="ml-2" />
                </TouchableOpacity>

                {/* Listing Type Tabs */}
                <View className="flex-row bg-muted/10 p-1 rounded-xl border border-border mb-8">
                    {(['sale', 'rent'] as const).map((type) => {
                        const isSelected = (filters.listing_type || 'sale') === type;
                        return (
                            <TouchableOpacity
                                key={type}
                                onPress={() => updateFilter('listing_type', type)}
                                className={cn(
                                    "flex-1 py-2.5 items-center justify-center rounded-lg",
                                    isSelected ? "bg-background shadow-sm" : ""
                                )}
                            >
                                <Text className={cn("font-bold capitalize", isSelected ? "text-primary" : "text-muted-foreground")}>
                                    {type === 'sale' ? 'For sale' : 'To rent'}
                                </Text>
                            </TouchableOpacity>
                        );
                    })}
                </View>

                {/* Filters Section */}
                <View className="gap-8">
                    {/* Bedrooms */}
                    <BedroomSelector />

                    {/* Price Range */}
                    <View className="gap-3">
                        <Text className="text-base font-medium">Price range</Text>
                        <View className="flex-row gap-4">
                            <View className="flex-1 gap-2">
                                <Text className="text-xs text-muted-foreground">Min</Text>
                                <TextInput
                                    className="h-12 border border-border rounded-xl px-4 bg-background font-medium"
                                    placeholder="No min"
                                    keyboardType="numeric"
                                    value={filters.min_price?.toString()}
                                    onChangeText={(t) => updateFilter('min_price', t ? parseInt(t) : undefined)}
                                    placeholderTextColor={isDarkMode ? "#525252" : "#9ca3af"}
                                />
                            </View>
                            <View className="flex-1 gap-2">
                                <Text className="text-xs text-muted-foreground">Max</Text>
                                <TextInput
                                    className="h-12 border border-border rounded-xl px-4 bg-background font-medium"
                                    placeholder="No max"
                                    keyboardType="numeric"
                                    value={filters.max_price?.toString()}
                                    onChangeText={(t) => updateFilter('max_price', t ? parseInt(t) : undefined)}
                                    placeholderTextColor={isDarkMode ? "#525252" : "#9ca3af"}
                                />
                            </View>
                        </View>
                    </View>

                    {/* Amenities */}
                    <View className="gap-3">
                        <Text className="text-base font-medium">Amenities</Text>
                        <AmenitySelector
                            value={filters.amenities}
                            onValueChange={(val) => updateFilter('amenities', val)}
                        />
                    </View>
                </View>

                {/* Footer */}
                <View className="absolute bottom-0 left-0 right-0 p-4 bg-background border-t border-border flex-row gap-4 items-center shadow-lg pb-10">
                    <TouchableOpacity onPress={handleReset} className="px-4 py-3">
                        <Text className="font-medium text-muted-foreground underline">Clear filters</Text>
                    </TouchableOpacity>
                    <Button
                        onPress={handleApply}
                        className={`flex-1 rounded-lg ${isSearchDisabled ? 'opacity-50' : ''}`}
                        disabled={isSearchDisabled}
                    >
                        <Text className="text-base font-bold">
                            {totalCount !== undefined ? 'Show results' : 'Search'}
                        </Text>
                    </Button>
                </View>
            </ScrollView>
        </View>
    );
}
