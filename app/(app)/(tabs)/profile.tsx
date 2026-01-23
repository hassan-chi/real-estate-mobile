import { View, ScrollView, Alert } from 'react-native';
import { Stack, router } from 'expo-router';
import { Text } from '@/components/ui/text';
import { Button } from '@/components/ui/button';
import { SafeAreaView } from '@/components/ui/safe-area-view';
import { ProfileHeader } from '@/components/profile-header';
import { SettingsItem } from '@/components/settings-item';
import {
  User,
  Settings,
  Shield,
  Bell,
  LogOut,
  Briefcase,
  ChevronRight,
  CircleHelp,
  Moon
} from 'lucide-react-native';
import { useTheme } from '@react-navigation/native';
import { ThemeToggle } from '@/components/ui/theme-toggle';
import useAuth from '@/lib/feature/User/store/useAuth';
import { useRef } from 'react';
import { LogoutSheet, LogoutSheetRef } from '@/components/logout-sheet';
import AsyncStorage from '@react-native-async-storage/async-storage';
import axiosInstance from '@/lib/core/api/client';

import { GuestProfileView } from '@/components/guest-profile-view';


export default function Profile() {
  const { logout, isAuthenticated } = useAuth();
  const { colors } = useTheme();
  const logoutSheetRef = useRef<LogoutSheetRef>(null);

  if (!isAuthenticated) {
    return <GuestProfileView />;
  }

  const handleBecomeSeller = () => {
    Alert.alert(
      "Become a Seller",
      "Are you sure you want to upgrade your account to Seller status? This will allow you to list properties.",
      [
        {
          text: "Cancel",
          style: "cancel"
        },
        {
          text: "Confirm Upgrade",
          onPress: () => {
            console.log("Upgrade confirmed");
            // TODO: Call API to upgrade user
            Alert.alert("Success", "Welcome to the Seller verify program!");
          }
        }
      ]
    );
  };

  const handleLogoutPress = () => {
    logoutSheetRef.current?.present();
  };

  const confirmLogout = async () => {
    await AsyncStorage.removeItem('@userToken');
    axiosInstance.defaults.headers.common['Authorization'] = ``;
    logout();
    router.replace('/');
  };

  return (
    <SafeAreaView className="flex-1 bg-background">
      <Stack.Screen options={{ headerShown: false }} />
      <ScrollView className="flex-1" contentContainerClassName="pb-24">

        <ProfileHeader />

        <View className="px-4 gap-6">
          {/* Become a Seller Banner */}
          <View className="bg-primary/10 p-5 rounded-2xl border border-primary/20 relative overflow-hidden">
            <View className="absolute -right-6 -top-6 bg-primary/20 rounded-full w-24 h-24" />
            <View className="absolute -left-4 -bottom-4 bg-primary/20 rounded-full w-16 h-16" />

            <View className="flex-row items-center gap-4 mb-3">
              <View className="bg-primary/20 p-2.5 rounded-xl">
                <Briefcase size={24} color={colors.primary} />
              </View>
              <View className="flex-1">
                <Text className="font-bold text-lg">Become a Seller</Text>
                <Text className="text-muted-foreground text-xs">Start listing your properties today</Text>
              </View>
            </View>

            <Button
              className="w-full shadow-md bg-primary"
              onPress={handleBecomeSeller}
            >
              <Text className="font-bold">Upgrade Now</Text>
              <ChevronRight size={16} color={colors.background} className="ml-2" />
            </Button>
          </View>

          {/* Account Settings */}
          <View>
            <Text className="text-sm font-bold text-muted-foreground mb-3 px-1 uppercase tracking-wider">Account</Text>
            <View className="rounded-2xl overflow-hidden border border-border bg-card">
              <SettingsItem
                icon={User}
                title="Personal Information"
                onPress={() => { }}
              />
              <SettingsItem
                icon={Shield}
                title="Security"
                onPress={() => { }}
              />
              <SettingsItem
                icon={Bell}
                title="Notifications"
                rightElement={
                  <View className="bg-destructive rounded-full w-5 h-5 items-center justify-center">
                    <Text className="text-[10px] text-white font-bold">2</Text>
                  </View>
                }
                onPress={() => { }}
              />
            </View>
          </View>

          {/* App Settings */}
          <View>
            <Text className="text-sm font-bold text-muted-foreground mb-3 px-1 uppercase tracking-wider">Preferences</Text>
            <View className="rounded-2xl overflow-hidden border border-border bg-card">
              <SettingsItem
                icon={Moon}
                title="Dark Mode"
                rightElement={<ThemeToggle />}
              />
              <SettingsItem
                icon={Settings}
                title="General"
                onPress={() => { }}
              />
            </View>
          </View>

          {/* Support */}
          <View>
            <Text className="text-sm font-bold text-muted-foreground mb-3 px-1 uppercase tracking-wider">Support</Text>
            <View className="rounded-2xl overflow-hidden border border-border bg-card">
              <SettingsItem
                icon={CircleHelp}
                title="Help Center"
                onPress={() => { }}
              />
            </View>
          </View>

          {/* Logout */}
          <Button
            variant="destructive"
            className="mt-2 mb-6"
            onPress={handleLogoutPress}
          >
            <LogOut size={18} color="white" className="mr-2" />
            <Text>Log Out</Text>
          </Button>
        </View>

      </ScrollView>

      <LogoutSheet
        ref={logoutSheetRef}
        onConfirm={confirmLogout}
      />
    </SafeAreaView>
  );
}
