import { View, ScrollView } from 'react-native';
import { Stack } from 'expo-router';
import { Text } from '@/components/ui/text';
import { SafeAreaView } from '@/components/ui/safe-area-view';
import { AdsCarousel, Ad } from '@/components/ads-carousel';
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

          {/* <View className="gap-4">
            {PROPERTIES_DATA.map((property) => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </View> */}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
