import React, { useState, useMemo, useCallback } from 'react';
import { View, FlatList, TextInput, TouchableOpacity, Image, ActivityIndicator, RefreshControl } from 'react-native';
import { useRouter } from 'expo-router';
import { Text } from '@/components/ui/text';
import { SearchFilterSheet } from '@/components/search-filter-sheet';
import { Search as SearchIcon, MapPin, BedDouble, Bath, Ruler } from 'lucide-react-native';
import { useUniwind } from 'uniwind';
import { cn } from '@/lib/utils';
import { SafeAreaView } from '@/components/ui/safe-area-view';
import { useGetProperties } from '@/lib/feature/Property/hooks/use-get-properties';
import type { PropertyFilterParams, PropertyListItem } from '@/lib/feature/Property/types/property';
import { PropertyCard } from '@/components/property-card';
import { SearchInput } from '@/components/ui/search-input';
import { useGetAds } from '@/lib/feature/Ads/hooks/use-get-ads';
import { SearchAdCard } from '@/components/search-ad-card';
import type { Ad } from '@/lib/feature/Ads/types/ad';

export type SearchFilters = {
  province_id?: number;
  city_id?: number;
  listing_type?: 'rent' | 'sale';
  min_price?: string;
  max_price?: string;
  bedrooms?: number;
  amenities?: number[];
};

export default function SearchScreen() {
  const { theme } = useUniwind();
  const router = useRouter();
  const isDarkMode = theme === 'dark';
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilters, setActiveFilters] = useState<SearchFilters>({});

  // Convert UI filters to API params
  const apiFilters: PropertyFilterParams = useMemo(() => ({
    province_id: activeFilters.province_id,
    city_id: activeFilters.city_id,
    listing_type: activeFilters.listing_type,
    min_price: activeFilters.min_price ? parseInt(activeFilters.min_price, 10) : undefined,
    max_price: activeFilters.max_price ? parseInt(activeFilters.max_price, 10) : undefined,
    bedrooms: activeFilters.bedrooms && activeFilters.bedrooms > 0 ? activeFilters.bedrooms : undefined,
    amenities: activeFilters.amenities,
    page_size: 10,
  }), [activeFilters]);

  const {
    data,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isLoading,
    isError,
    refetch,
    isRefetching,
  } = useGetProperties(apiFilters, searchQuery);

  // Fetch search ads
  const { data: searchAds } = useGetAds('search');

  // Define types for list items
  type ListItem =
    | { type: 'property'; data: PropertyListItem }
    | { type: 'ad'; data: Ad };

  // Flatten pages into a single array of properties and inject ads every 2 properties
  const listData: ListItem[] = useMemo(() => {
    const properties = data?.pages.flatMap(page => page.items) ?? [];
    const result: ListItem[] = [];
    let adIndex = 0;

    properties.forEach((property, index) => {
      result.push({ type: 'property', data: property });

      // Insert an ad after every 2 properties
      if ((index + 1) % 2 === 0 && searchAds && searchAds.length > 0) {
        const ad = searchAds[adIndex % searchAds.length];
        result.push({ type: 'ad', data: ad });
        adIndex++;
      }
    });

    return result;
  }, [data, searchAds]);

  const properties = useMemo(() => {
    return data?.pages.flatMap(page => page.items) ?? [];
  }, [data]);

  const totalCount = data?.pages[0]?.count ?? 0;

  const handleFilterApply = useCallback((filters: SearchFilters) => {
    setActiveFilters(filters);
  }, []);

  const handleLoadMore = useCallback(() => {
    if (hasNextPage && !isFetchingNextPage) {
      fetchNextPage();
    }
  }, [hasNextPage, isFetchingNextPage, fetchNextPage]);

  const renderItem = useCallback(({ item }: { item: ListItem }) => {
    if (item.type === 'ad') {
      return <SearchAdCard ad={item.data} />;
    }
    return <PropertyCard property={item.data} onPress={() => router.push(`/property/${item.data.id}`)} />;
  }, [router]);

  const renderFooter = useCallback(() => {
    if (!isFetchingNextPage) return null;
    return (
      <View className="py-4 items-center">
        <ActivityIndicator size="small" color={isDarkMode ? '#fff' : '#000'} />
      </View>
    );
  }, [isFetchingNextPage, isDarkMode]);

  const renderEmpty = useCallback(() => {
    if (isLoading) return null;
    return (
      <View className="flex-1 items-center justify-center py-20">
        <Text className="text-muted-foreground text-lg">No properties found</Text>
        <Text className="text-muted-foreground text-sm mt-2">Try adjusting your filters</Text>
      </View>
    );
  }, [isLoading]);

  return (
    <SafeAreaView className="flex-1 bg-background" edges={['top']}>
      <View className="flex-1 px-4">
        {/* Header / Search Bar */}
        <View className="flex-row items-center gap-3 py-4">
          <SearchInput className='flex-1' onValueChange={setSearchQuery} defaultValue={searchQuery} placeholder="Search properties..." debounceMs={500} />
          <SearchFilterSheet onApply={handleFilterApply} initialFilters={activeFilters} />
        </View>

        {/* Loading State */}
        {isLoading ? (
          <View className="flex-1 items-center justify-center">
            <ActivityIndicator size="large" color={isDarkMode ? '#fff' : '#000'} />
            <Text className="text-muted-foreground mt-4">Loading properties...</Text>
          </View>
        ) : isError ? (
          <View className="flex-1 items-center justify-center">
            <Text className="text-destructive text-lg">Failed to load properties</Text>
            <TouchableOpacity
              onPress={() => refetch()}
              className="mt-4 bg-primary px-6 py-2 rounded-lg"
            >
              <Text className="text-primary-foreground font-medium">Retry</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <FlatList
            data={listData}
            keyExtractor={(item, index) =>
              item.type === 'ad'
                ? `ad-${item.data.id}-${index}`
                : `property-${item.data.id}`
            }
            renderItem={renderItem}
            contentContainerStyle={{ paddingBottom: 100 }}
            showsVerticalScrollIndicator={false}
            onEndReached={handleLoadMore}
            onEndReachedThreshold={0.5}
            ListFooterComponent={renderFooter}
            ListEmptyComponent={renderEmpty}
            ListHeaderComponent={() => (
              <Text className="text-lg font-semibold mb-4">
                {totalCount} {totalCount === 1 ? 'Result' : 'Results'} found
              </Text>
            )}
            refreshControl={
              <RefreshControl
                refreshing={isRefetching}
                onRefresh={refetch}
                tintColor={isDarkMode ? '#fff' : '#000'}
              />
            }
          />
        )}
      </View>
    </SafeAreaView>
  );
}
