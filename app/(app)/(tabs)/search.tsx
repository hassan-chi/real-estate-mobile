import React, { useState, useMemo, useCallback } from 'react';
import { View, FlatList, TouchableOpacity, ActivityIndicator, RefreshControl } from 'react-native';
import { useRouter } from 'expo-router';
import { Text } from '@/components/ui/text';
import { useUniwind } from 'uniwind';
import { SafeAreaView } from '@/components/ui/safe-area-view';
import { useGetProperties } from '@/lib/feature/Property/hooks/use-get-properties';
import type { PropertyFilterParams, PropertyListItem } from '@/lib/feature/Property/types/property';
import { PropertyCard } from '@/components/property-card';
import { useGetAds } from '@/lib/feature/Ads/hooks/use-get-ads';
import { SearchAdCard } from '@/components/search-ad-card';
import type { Ad } from '@/lib/feature/Ads/types/ad';
import { SearchFilterView } from '@/components/search-filter-view';
import { LocationSearchPage, LocationValue } from '@/components/location-search-page';
import { Search, ChevronLeft, Filter } from 'lucide-react-native';

export type SearchFilters = {
  province_id?: number;
  city_id?: number;
  listing_type?: 'rent' | 'sale';
  min_price?: number;
  max_price?: number;
  bedrooms?: number;
  amenities?: number[];
};

export default function SearchScreen() {
  const { theme } = useUniwind();
  const router = useRouter();
  const isDarkMode = theme === 'dark';

  const [viewMode, setViewMode] = useState<'filters' | 'results' | 'location'>('filters');
  const [activeFilters, setActiveFilters] = useState<SearchFilters>({ listing_type: 'sale' });
  const [searchQuery, setSearchQuery] = useState(''); // Kept for legacy compatibility if needed

  // Convert UI filters to API params
  const apiFilters: PropertyFilterParams = useMemo(() => ({
    province_id: activeFilters.province_id,
    city_id: activeFilters.city_id,
    listing_type: activeFilters.listing_type,
    min_price: activeFilters.min_price,
    max_price: activeFilters.max_price,
    bedrooms: activeFilters.bedrooms && activeFilters.bedrooms > 0 ? activeFilters.bedrooms : undefined,
    amenities: activeFilters.amenities,
    page_size: 10,
  }), [activeFilters]);

  // Only fetch when in results mode or aggressively prefetch
  const {
    data,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isLoading,
    isError,
    refetch,
    isRefetching,
  } = useGetProperties(apiFilters, searchQuery); // Query is always active for prefetching count

  const totalCount = data?.pages[0]?.count ?? 0;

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

  const handleFilterApply = useCallback((filters: SearchFilters) => {
    setActiveFilters(filters);
    setViewMode('results');
  }, []);

  const handleLocationSelect = useCallback((value: LocationValue) => {
    setActiveFilters(prev => ({
      ...prev,
      province_id: value.province_id,
      city_id: value.city_id
    }));
    setViewMode('filters');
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
        <TouchableOpacity onPress={() => setViewMode('filters')} className="mt-4">
          <Text className="text-primary font-bold">Adjust Filters</Text>
        </TouchableOpacity>
      </View>
    );
  }, [isLoading]);

  // View Routing
  if (viewMode === 'location') {
    return (
      <LocationSearchPage
        onBack={() => setViewMode('filters')}
        onSelect={handleLocationSelect}
        initialValue={{ province_id: activeFilters.province_id, city_id: activeFilters.city_id }}
      />
    );
  }

  if (viewMode === 'filters') {
    return (
      <SafeAreaView className="flex-1 bg-background" edges={['top']}>
        <SearchFilterView
          onApply={handleFilterApply}
          initialFilters={activeFilters}
          onLocationClick={() => setViewMode('location')}
          totalCount={totalCount}
        />
      </SafeAreaView>
    )
  }

  // Results View ... (rest is same)
  return (
    <SafeAreaView className="flex-1 bg-background" edges={['top']}>
      <View className="flex-1 px-4">
        {/* Header with Back to Filters */}
        <View className="flex-row items-center justify-between py-4 border-b border-border mb-2">
          <TouchableOpacity onPress={() => setViewMode('filters')} className="flex-row items-center gap-1">
            <ChevronLeft size={24} color={isDarkMode ? '#fff' : '#000'} />
            <View className="bg-muted/20 px-3 py-2 rounded-lg flex-row items-center gap-2">
              <Filter size={16} color={isDarkMode ? '#fff' : '#000'} />
              <Text className="font-medium">Filters / Search</Text>
            </View>
          </TouchableOpacity>
          <Text className="text-sm font-medium text-muted-foreground">
            {totalCount} {totalCount === 1 ? 'Result' : 'Results'}
          </Text>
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
