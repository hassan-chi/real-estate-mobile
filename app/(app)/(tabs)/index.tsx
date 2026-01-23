import { View, ScrollView } from 'react-native';
import { Stack } from 'expo-router';
import { Text } from '@/components/ui/text';
import { SafeAreaView } from '@/components/ui/safe-area-view';
import { AdsCarousel, Ad } from '@/components/ads-carousel';
import { PropertyCard, Property } from '@/components/property-card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Bell } from 'lucide-react-native';
import { useTheme } from '@react-navigation/native';
import useAuth from '@/lib/feature/User/store/useAuth';

const ADS_DATA: Ad[] = [
  {
    id: '1',
    image:
      'https://images.unsplash.com/photo-1560518883-ce09059eeffa?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
    title: 'Modern Apartments',
    subtitle: 'Starting from $1,200/mo',
  },
  {
    id: '2',
    image:
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
    title: 'Luxury Villas',
    subtitle: 'Exclusive living experience',
  },
  {
    id: '3',
    image:
      'https://images.unsplash.com/photo-1600596542815-2495db9dc2c3?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
    title: 'Cozy Homes',
    subtitle: 'Find your perfect place',
  },
];

const PROPERTIES_DATA: Property[] = [
  {
    id: '1',
    image:
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
    price: 450000,
    type: 'House',
    location: '123 Palm Ave, Beverly Hills',
    beds: 4,
    baths: 3,
    area: 2500,
  },
  {
    id: '2',
    image:
      'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
    price: 2800,
    type: 'Apartment',
    location: '456 Market St, Downtown',
    beds: 2,
    baths: 2,
    area: 1100,
  },
  {
    id: '3',
    image:
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
    price: 3200000,
    type: 'House',
    location: '789 Ocean Dr, Malibu',
    beds: 5,
    baths: 4.5,
    area: 4200,
  },
  {
    id: '4',
    image:
      'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80',
    price: 1800,
    type: 'Apartment',
    location: '101 Pine St, Suburbia',
    beds: 1,
    baths: 1,
    area: 750,
  },
];

export default function Home() {
  const { user, isAuthenticated } = useAuth();
  const { colors } = useTheme();

  return (
    <SafeAreaView className="bg-background flex-1">
      <Stack.Screen options={{ headerShown: false }} />
      <ScrollView className="flex-1" contentContainerClassName="pb-24">
        {/* Header */}
        {isAuthenticated && (
          <View className="flex-row items-center justify-between px-4 py-4">
            <View className="flex-row items-center gap-3">
              <Avatar alt={''} className="border-border h-10 w-10 border">
                <AvatarImage source={{ uri: 'https://github.com/shadcn.png' }} />
                <AvatarFallback>
                  <Text>{user?.username?.substring(0, 2).toUpperCase() || 'US'}</Text>
                </AvatarFallback>
              </Avatar>
              <View>
                <Text className="text-muted-foreground text-xs font-medium">Welcome back!</Text>
                <Text className="text-lg font-bold">{user?.username || 'Guest'}</Text>
              </View>
            </View>
            <View className="bg-secondary/30 rounded-full p-2">
              <Bell size={20} color={colors.text} />
            </View>
          </View>
        )}

        {/* Ads Carousel */}
        <View className="mb-6">
          <AdsCarousel data={ADS_DATA} />
        </View>

        {/* Featured Properties Section */}
        <View className="mb-4 px-4">
          <View className="mb-4 flex-row items-center justify-between">
            <Text className="text-xl font-bold">Featured Properties</Text>
            <Text className="text-primary text-sm font-medium">See All</Text>
          </View>

          <View className="gap-4">
            {PROPERTIES_DATA.map((property) => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
