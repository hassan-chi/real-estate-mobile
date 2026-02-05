import { Stack, useRouter, useSegments } from 'expo-router';
import { useEffect } from 'react';
import { View, ActivityIndicator } from 'react-native';
import useUser from '@/lib/feature/User/hooks/use-user';
import { useRequestCheck } from '@/lib/shared/hooks/use-request-check';
import useAuth from '@/lib/feature/User/store/useAuth';

// Custom Protected Component
const Protected = ({ guard, children }: { guard: boolean; children: React.ReactNode }) => {
  return <>{children}</>;
};

// Patch Stack with Protected
(Stack as any).Protected = Protected;

const Layout = () => {
  const { isAuthenticated } = useAuth();
  const userQuery = useUser(isAuthenticated);
  const router = useRouter();
  const segments = useSegments();

  useRequestCheck({
    service: userQuery
  });

  useEffect(() => {
    // 1. Check for Protected Routes
    const inProtectedGroup = segments.some((segment) =>
      ['create', 'edit', 'my-properties', 'notifications'].includes(segment)
    );

    if (inProtectedGroup && !isAuthenticated) {
      router.replace('/(app)/(tabs)/profile');
      return;
    }

    if (!isAuthenticated || userQuery.isLoading) return;

    if (userQuery.data && !userQuery.data.profile_completed) {
      const isOnCompletePage = segments.some((segment) => segment === 'complete');
      if (!isOnCompletePage) {
        router.replace('/profile/complete');
      }
    }
  }, [userQuery.data, userQuery.isLoading, segments, isAuthenticated]);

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

      {/* Protected Property Routes */}
      <Stack.Protected guard={isAuthenticated}>
        <Stack.Screen name="property/create" options={{ headerShown: true, title: 'List Property' }} />
        <Stack.Screen name="property/edit/[id]" options={{ headerShown: true, title: 'Edit Property' }} />
        <Stack.Screen name="property/my-properties" options={{ headerShown: true, title: 'My Properties' }} />
        <Stack.Screen name="notifications/index" />
      </Stack.Protected>

      <Stack.Screen name="property/[id]" />
    </Stack>
  );
};

export default Layout;
