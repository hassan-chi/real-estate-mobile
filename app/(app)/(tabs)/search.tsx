import React, { useState } from 'react';
import { View, FlatList, TextInput, TouchableOpacity, Image } from 'react-native';
import { useRouter } from 'expo-router';
import { Text } from '@/components/ui/text';
import { SearchFilterSheet, SearchFilters } from '@/components/search-filter-sheet';
import { Search as SearchIcon, MapPin, BedDouble, Bath } from 'lucide-react-native';
import { useUniwind } from 'uniwind';
import { cn } from '@/lib/utils';
import { SafeAreaView } from '@/components/ui/safe-area-view';

// Mock Data for demonstration
const MOCK_ADS = [
  {
    id: '1',
    title: 'Modern Apartment in Baghdad',
    price: '$1,200/mo',
    location: 'Baghdad, Karrada',
    image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=500&auto=format&fit=crop&q=60',
    beds: 2,
    baths: 2,
    type: 'Rent'
  },
  {
    id: '2',
    title: 'Luxury Villa with Pool',
    price: '$450,000',
    location: 'Erbil, Dream City',
    image: 'https://images.unsplash.com/photo-1613977257377-2342dbe18036?w=500&auto=format&fit=crop&q=60',
    beds: 4,
    baths: 3,
    type: 'Sale'
  },
  {
    id: '3',
    title: 'Cozy Studio Downtown',
    price: '$800/mo',
    location: 'Basra, Al-Jazaer',
    image: 'https://images.unsplash.com/photo-1536376072261-38c75010e6c9?w=500&auto=format&fit=crop&q=60',
    beds: 1,
    baths: 1,
    type: 'Rent'
  },
];

export default function SearchScreen() {
  const { theme } = useUniwind();
  const router = useRouter(); // Add router
  const isDarkMode = theme === 'dark';
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilters, setActiveFilters] = useState<SearchFilters>({});

  const handleFilterApply = (filters: SearchFilters) => {
    setActiveFilters(filters);
    console.log('Applied filters:', filters);
    // Here you would typically trigger a refetch with the new filters
  };

  const renderAdItem = ({ item }: { item: typeof MOCK_ADS[0] }) => (
    <TouchableOpacity
      className="bg-card rounded-2xl overflow-hidden border border-border mb-4 shadow-sm"
      onPress={() => router.push(`/properties/${item.id}`)}
    >
      <View className="h-48 w-full bg-muted">
        <Image source={{ uri: item.image }} className="w-full h-full" resizeMode="cover" />
        <View className="absolute top-3 left-3 bg-black/60 px-2 py-1 rounded-md">
          <Text className="text-white text-xs font-medium">{item.type}</Text>
        </View>
      </View>
      <View className="p-4 gap-2">
        <View className="flex-row justify-between items-start">
          <View className="flex-1 mr-2">
            <Text className="text-lg font-semibold" numberOfLines={1}>{item.title}</Text>
            <View className="flex-row items-center gap-1 mt-1">
              <MapPin size={14} className="text-muted-foreground" />
              <Text className="text-sm text-muted-foreground">{item.location}</Text>
            </View>
          </View>
          <Text className="text-primary font-bold text-lg">{item.price}</Text>
        </View>

        <View className="flex-row gap-4 mt-1">
          <View className="flex-row items-center gap-1 bg-muted/20 px-2 py-1 rounded-md">
            <BedDouble size={14} className="text-muted-foreground" />
            <Text className="text-xs text-muted-foreground">{item.beds} Beds</Text>
          </View>
          <View className="flex-row items-center gap-1 bg-muted/20 px-2 py-1 rounded-md">
            <Bath size={14} className="text-muted-foreground" />
            <Text className="text-xs text-muted-foreground">{item.baths} Baths</Text>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView className="flex-1 bg-background" edges={['top']}>
      <View className="flex-1 px-4">
        {/* Header / Search Bar */}
        <View className="flex-row items-center gap-3 py-4">
          <View className={cn(
            "flex-1 flex-row items-center gap-2 px-3 py-2.5 rounded-xl border",
            isDarkMode ? "bg-muted/10 border-border" : "bg-white border-input"
          )}>
            <SearchIcon color={isDarkMode ? "#fff" : "#000"} size={20} className="text-muted-foreground" />
            <TextInput
              placeholder="Search properties..."
              value={searchQuery}
              onChangeText={setSearchQuery}
              className={cn("flex-1 text-base", isDarkMode ? "text-foreground" : "text-foreground")}
              placeholderTextColor={isDarkMode ? "#525252" : "#9ca3af"}
            />
          </View>
          <SearchFilterSheet onApply={handleFilterApply} initialFilters={activeFilters} />
        </View>

        {/* Content */}
        <FlatList
          data={MOCK_ADS}
          keyExtractor={(item) => item.id}
          renderItem={renderAdItem}
          contentContainerStyle={{ paddingBottom: 100 }}
          showsVerticalScrollIndicator={false}
          ListHeaderComponent={() => (
            <Text className="text-lg font-semibold mb-4">
              {MOCK_ADS.length} Results found
            </Text>
          )}
        />
      </View>
    </SafeAreaView>
  );
}
