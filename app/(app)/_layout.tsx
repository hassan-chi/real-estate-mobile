import { Stack, useRouter, useSegments } from 'expo-router';
import { useEffect } from 'react';
import { View, ActivityIndicator } from 'react-native';
import useUser from '@/lib/feature/User/hooks/use-user';
import { useRequestCheck } from '@/lib/shared/hooks/use-request-check';
import useAuth from '@/lib/feature/User/store/useAuth';

const Layout = () => {
  const { isAuthenticated } = useAuth();
  const userQuery = useUser({ enabled: isAuthenticated });
  const router = useRouter();
  const segments = useSegments();

  useRequestCheck({
    service: userQuery
  })

  useEffect(() => {
    if (!isAuthenticated || userQuery.isLoading) return;

    // Check if user has completed their profile
    if (userQuery.data && !userQuery.data.profile_completed) {
      // Only redirect if not already on the complete profile page
      const isOnCompletePage = segments.some(segment => segment === 'complete');
      if (!isOnCompletePage) {
        router.replace('/profile/complete');
      }
    }
  }, [userQuery.data, userQuery.isLoading, segments, isAuthenticated]);

  // Show loading state ONLY if we are authenticated and checking profile
  if (isAuthenticated && userQuery.isLoading) {
    return (
      <View className="flex-1 items-center justify-center bg-background">
        <ActivityIndicator size="large" />
      </View>
    );
  }

  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="(tabs)" />
      <Stack.Screen name="profile/complete" />
    </Stack>
  );
};

export default Layout;
