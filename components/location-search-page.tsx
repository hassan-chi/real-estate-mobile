import React, { useCallback, useMemo, useState, useEffect } from 'react';
import { View, TouchableOpacity, TextInput, FlatList, ActivityIndicator, SafeAreaView } from 'react-native';
import { Text } from '@/components/ui/text';
import { Search, MapPin, ChevronLeft, X } from 'lucide-react-native';
import { useUniwind } from 'uniwind';
import { cn } from '@/lib/utils';
import { useEssentials } from '@/lib/feature/Essentials/hooks/use-essentials';
import { useSearchLocations } from '@/lib/feature/Essentials/hooks/use-search-locations';
import { LocationSearchResult } from '@/lib/feature/Essentials/types/essentials';
import { useDebounce } from '@uidotdev/usehooks';

export type LocationValue = {
    province_id?: number;
    city_id?: number;
    locationLabel?: string;
};

type LocationSearchPageProps = {
    onBack: () => void;
    onSelect: (value: LocationValue) => void;
    initialValue?: LocationValue;
};

export const LocationSearchPage = ({ onBack, onSelect, initialValue }: LocationSearchPageProps) => {
    const { theme } = useUniwind();
    const isDarkMode = theme === 'dark';
    const { data: essentials, isLoading: isLoadingEssentials } = useEssentials();

    const [step, setStep] = useState<'province' | 'city'>('province');
    const [selectedProvinceId, setSelectedProvinceId] = useState<number | undefined>(initialValue?.province_id);
    const [searchQuery, setSearchQuery] = useState('');

    // Using useDebounce from @uidotdev/usehooks
    const debouncedQuery = useDebounce(searchQuery, 500);

    const { data: searchResults, isLoading: isLoadingSearch } = useSearchLocations(debouncedQuery);

    const handleProvinceSelect = (provinceId: number) => {
        setSelectedProvinceId(provinceId);
        setStep('city');
        setSearchQuery('');
    };

    const handleCitySelect = (city: any) => {
        const provinceName = essentials?.province.find(p => p.id === selectedProvinceId)?.name;
        const locationLabel = `${city.name}, ${provinceName}`;

        onSelect({
            province_id: selectedProvinceId,
            city_id: city.id,
            locationLabel
        });
    };

    const handleSearchResultSelect = (result: LocationSearchResult) => {
        onSelect({
            province_id: result.province_id,
            city_id: result.city_id,
            locationLabel: result.display_name
        });
    };

    const handleBack = () => {
        if (searchQuery.length > 0) {
            setSearchQuery('');
            return;
        }
        if (step === 'city') {
            setStep('province');
            setSelectedProvinceId(undefined);
            return;
        }
        onBack();
    };

    // Determine what data to show
    const isSearching = debouncedQuery.length > 0;
    const currentData = useMemo(() => {
        if (isSearching) {
            return searchResults || [];
        }
        if (!essentials) return [];

        if (step === 'province') {
            return essentials.province;
        } else {
            return essentials.city.filter(c => c.region_id === selectedProvinceId);
        }
    }, [isSearching, searchResults, essentials, step, selectedProvinceId]);

    const renderItem = useCallback(({ item }: { item: any }) => {
        if (isSearching) {
            return (
                <TouchableOpacity
                    onPress={() => handleSearchResultSelect(item as LocationSearchResult)}
                    className="flex-row items-center py-4 border-b border-border"
                >
                    <View className="bg-muted/10 p-2 rounded-full mr-3">
                        <MapPin size={18} color={isDarkMode ? '#ffffff' : '#000000'} />
                    </View>
                    <View className="flex-1">
                        <Text className="text-base font-medium">{item.display_name}</Text>
                        <Text className="text-xs text-muted-foreground">City</Text>
                    </View>
                </TouchableOpacity>
            );
        }

        return (
            <TouchableOpacity
                onPress={() => step === 'province' ? handleProvinceSelect(item.id) : handleCitySelect(item)}
                className="flex-row items-center py-4 border-b border-border"
            >
                <View className="bg-muted/10 p-2 rounded-full mr-3">
                    <MapPin size={18} color={isDarkMode ? '#ffffff' : '#000000'} />
                </View>
                <Text className="flex-1 text-base">{item.name}</Text>
                <ChevronLeft size={16} color={isDarkMode ? '#525252' : '#a3a3a3'} className="transform rotate-180" />
            </TouchableOpacity>
        );
    }, [step, isDarkMode, isSearching, handleProvinceSelect, handleCitySelect, handleSearchResultSelect]);

    return (
        <SafeAreaView className="flex-1 bg-background">
            <View className="flex-1">
                {/* Header */}
                <View className="px-4 py-2 border-b border-border flex-row items-center gap-2">
                    <TouchableOpacity onPress={handleBack} className="p-2 -ml-2">
                        <ChevronLeft size={24} color={isDarkMode ? '#ffffff' : '#000000'} />
                    </TouchableOpacity>
                    <View className="flex-1">
                        <Text className="text-lg font-bold">
                            {isSearching ? 'Search Results' : (step === 'province' ? 'Select Location' : 'Select City')}
                        </Text>
                    </View>
                </View>

                {/* Search Bar */}
                <View className="px-4 py-3">
                    <View className="flex-row items-center bg-muted/10 rounded-xl px-3 h-12 border border-border">
                        <Search size={20} color={isDarkMode ? '#A1A1A1' : '#6B7280'} />
                        <TextInput
                            className={cn(
                                "flex-1 ml-2 font-medium h-full",
                                isDarkMode ? "text-white" : "text-black"
                            )}
                            placeholder="Search location..."
                            placeholderTextColor={isDarkMode ? "#A1A1A1" : "#9CA3AF"}
                            value={searchQuery}
                            onChangeText={setSearchQuery}
                            autoCorrect={false}
                            autoFocus={true}
                        />
                        {searchQuery.length > 0 && (
                            <TouchableOpacity onPress={() => setSearchQuery('')}>
                                <X size={16} color={isDarkMode ? '#A1A1A1' : '#6B7280'} />
                            </TouchableOpacity>
                        )}
                    </View>
                </View>

                {/* Results List */}
                {isLoadingEssentials || (isSearching && isLoadingSearch) ? (
                    <View className="flex-1 items-center justify-center">
                        <ActivityIndicator />
                    </View>
                ) : (
                    <FlatList
                        data={currentData}
                        renderItem={renderItem}
                        keyExtractor={(item) =>
                            isSearching
                                ? `search-${(item as LocationSearchResult).city_id}`
                                : `browse-${step}-${item.id}`
                        }
                        contentContainerStyle={{ paddingHorizontal: 16, paddingBottom: 40 }}
                        ListEmptyComponent={() => (
                            <View className="flex-1 items-center justify-center py-10">
                                <Text className="text-muted-foreground">No locations found</Text>
                            </View>
                        )}
                        keyboardShouldPersistTaps="handled"
                    />
                )}
            </View>
        </SafeAreaView>
    );
};
