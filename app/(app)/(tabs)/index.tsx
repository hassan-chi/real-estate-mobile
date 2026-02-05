import { View, ScrollView, Pressable, RefreshControl } from 'react-native';
import { router, Stack } from 'expo-router';
import { Text } from '@/components/ui/text';
import { SafeAreaView } from '@/components/ui/safe-area-view';
import { AdsCarousel, Ad } from '@/components/ads-carousel';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Bell } from 'lucide-react-native';
import { useTheme } from '@react-navigation/native';
import useAuth from '@/lib/feature/User/store/useAuth';
import { useRecentProperties } from '@/lib/feature/Property/hooks/use-recent-properties';
import { PropertyCard } from '@/components/property-card';
import { useRefresh } from '@/lib/shared/hooks/use-refresh';
import { Toast } from 'toastify-react-native';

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
  const { data: properties, isLoading } = useRecentProperties();
  const { refreshing, onRefresh } = useRefresh({
    queryKeys: [['user'], ['recent-propertie']],
    onError: () => {
      Toast.error('Failed to refresh user data');
    }
  });

  return (
    <SafeAreaView className="bg-background flex-1">
      <Stack.Screen options={{ headerShown: false }} />
      <ScrollView className="flex-1" contentContainerClassName="pb-24"
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      >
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
            <Pressable
              onPress={() => router.push('/notifications')}
              className="bg-secondary/30 rounded-full p-2 relative"
            >
              <Bell size={20} color={colors.text} />
              {(user?.unread_notification_count ?? 0) > 0 && (
                <View className="absolute -top-1 -right-1 bg-destructive min-w-[18px] h-[18px] rounded-full items-center justify-center px-1">
                  <Text className="text-destructive-foreground text-[10px] font-bold">
                    {(user?.unread_notification_count ?? 0) > 99 ? '99+' : user?.unread_notification_count}
                  </Text>
                </View>
              )}
            </Pressable>
          </View>
        )}

        {/* Ads Carousel */}
        <View className="mb-6">
          <AdsCarousel data={ADS_DATA} />
        </View>

        {/* Recent Properties Section */}
        <View className="mb-4 px-4">
          <View className="mb-4 flex-row items-center justify-between">
            <Text className="text-xl font-bold">Recent Properties</Text>
            {/*<Text className="text-primary text-sm font-medium">See All</Text>*/}
          </View>

          <View className="gap-4">
            {isLoading ? (
              <View className="gap-4">
                {[1, 2, 3].map((i) => (
                  <View key={i} className="h-72 w-full bg-muted/20 animate-pulse rounded-2xl" />
                ))}
              </View>
            ) : (
              properties?.map((property) => (
                <PropertyCard key={property.id} property={property} onPress={() => router.push(`/property/${property.id}`)} />
              ))
            )}
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
