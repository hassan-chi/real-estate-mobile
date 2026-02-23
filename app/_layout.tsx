import '@/global.css';

import { NAV_THEME } from '@/lib/theme';
import MapLibreGL from '@maplibre/maplibre-react-native';
import { ThemeProvider } from '@react-navigation/native';
import { PortalHost } from '@rn-primitives/portal';
import { Slot } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useUniwind } from 'uniwind';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { QueryClient } from '@tanstack/query-core';
import { QueryClientProvider } from '@tanstack/react-query';
import ToastManager from 'toastify-react-native';
import useAuth from '@/lib/feature/User/store/useAuth';
import { useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import axiosInstance from '@/lib/core/api/client';
import { ActivityIndicator, View } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { BottomSheetModalProvider } from '@gorhom/bottom-sheet';
import { LogLevel, OneSignal } from 'react-native-onesignal';
import * as Notifications from 'expo-notifications';

export { ErrorBoundary } from 'expo-router';

const queryClient = new QueryClient();


Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: false,
    shouldSetBadge: false,
    shouldShowInForeground: true,
    shouldShowBanner: true,
    shouldShowList: true,
  }),
});
OneSignal.Debug.setLogLevel(LogLevel.Verbose);
OneSignal.initialize('88094226-5887-4939-8c97-b2aa5e1f8137');
OneSignal.Notifications.requestPermission(true);
export default function RootLayout() {
  const { theme } = useUniwind();
  const { setIsAuthenticated, setIsAuthLoading, setToken, isAuthLoading, setQueryClient } =
    useAuth();

  useEffect(() => {
    (async () => {
      setQueryClient(queryClient);
      try {
        const value = await AsyncStorage.getItem('@userToken');
        let jsonValue;
        try {
          jsonValue = JSON.parse(value || '{}');
        } catch {
          return;
        }

        if (jsonValue && jsonValue.token) {
          axiosInstance.defaults.headers.common['Authorization'] = `Bearer ${jsonValue.token} `;
          setToken(jsonValue.token);
          setIsAuthenticated(true);
          setIsAuthLoading(false);
        }
      } catch (error) {
        console.log(error);
      } finally {
        setIsAuthLoading(false);
      }
    })();
  }, []);
  if (isAuthLoading) {
    return (
      <View className="flex-1 items-center justify-center bg-white">
        <ActivityIndicator size="large" color="#3B82F6" />
      </View>
    );
  }
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <QueryClientProvider client={queryClient}>
        <ThemeProvider value={NAV_THEME[theme ?? 'light']}>
          <SafeAreaProvider>
            <BottomSheetModalProvider>
              <StatusBar style={theme === 'dark' ? 'light' : 'dark'} />
              <Slot />
              <ToastManager useModal={true} />
              <PortalHost />
            </BottomSheetModalProvider>
          </SafeAreaProvider>
        </ThemeProvider>
      </QueryClientProvider>
    </GestureHandlerRootView>
  );
}
