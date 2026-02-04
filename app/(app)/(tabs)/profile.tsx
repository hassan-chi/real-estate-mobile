import { View, ScrollView, Alert, RefreshControl } from 'react-native';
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
  Moon,
  Plus,
  Home,
  Eye,
  TrendingUp,
  Calendar,
  CreditCard,
  Crown,
  MessageSquare
} from 'lucide-react-native';
import { useTheme } from '@react-navigation/native';
import { ThemeToggle } from '@/components/ui/theme-toggle';
import useAuth from '@/lib/feature/User/store/useAuth';
import { useRef, useState, useCallback } from 'react';
import { LogoutSheet, LogoutSheetRef } from '@/components/logout-sheet';
import AsyncStorage from '@react-native-async-storage/async-storage';
import axiosInstance from '@/lib/core/api/client';
import { useUniwind } from 'uniwind';

import { GuestProfileView } from '@/components/guest-profile-view';
import type { SellerSubscription } from '@/lib/feature/User/types/seller';
import { OneSignal } from 'react-native-onesignal';


export default function Profile() {
  const { logout, isAuthenticated, user, queryClient } = useAuth();
  const { colors } = useTheme();
  const { theme } = useUniwind();
  const isDarkMode = theme === 'dark';
  const logoutSheetRef = useRef<LogoutSheetRef>(null);
  const [refreshing, setRefreshing] = useState(false);

  const isSeller = user?.role === 'seller';

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    try {
      await queryClient?.invalidateQueries({ queryKey: ['user'] });
      await queryClient?.refetchQueries({ queryKey: ['user'] });
    } catch (error) {
      console.error('Error refreshing profile:', error);
    } finally {
      setRefreshing(false);
    }
  }, [queryClient]);

  // Mock subscription data - TODO: Replace with API data
  const subscription: SellerSubscription = {
    id: 'sub_123',
    seller_id: 'seller_456',
    price: 29.99,
    start_date: '2024-01-15',
    plan_type: 'monthly',
    end_date: '2025-02-15',
    active: true
  };

  const getPlanLabel = (planType: string) => {
    switch (planType) {
      case 'monthly': return 'Monthly';
      case 'yearly': return 'Yearly';
      case 'per_listing': return 'Per Listing';
      default: return planType;
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  const getDaysRemaining = () => {
    const end = new Date(subscription.end_date);
    const now = new Date();
    const days = Math.ceil((end.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));
    return days > 0 ? days : 0;
  };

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
    OneSignal.logout();
    router.replace('/');
  };

  return (
    <SafeAreaView className="flex-1 bg-background">
      <Stack.Screen options={{ headerShown: false }} />
      <ScrollView
        className="flex-1"
        contentContainerClassName="pb-24"
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      >

        <ProfileHeader />

        <View className="px-4 gap-6">
          {/* Seller Dashboard or Upgrade Banner */}
          {isSeller ? (
            <View className="gap-5">
              {/* Premium Seller Badge */}
              <View className="relative overflow-hidden rounded-3xl">
                {/* Background gradient effect */}
                <View className={`absolute inset-0 ${isDarkMode ? 'bg-primary/20' : 'bg-primary/10'}`} />
                <View className="absolute -right-10 -top-10 w-32 h-32 rounded-full bg-primary/30" />
                <View className="absolute -left-8 -bottom-8 w-24 h-24 rounded-full bg-primary/20" />
                <View className="absolute right-1/3 top-1/2 w-16 h-16 rounded-full bg-primary/10" />

                <View className="p-5 relative">
                  <View className="flex-row items-center justify-between mb-5">
                    <View className="flex-row items-center gap-3">
                      <View className={`p-3 rounded-2xl ${isDarkMode ? 'bg-primary/30' : 'bg-primary/20'}`}>
                        <Briefcase size={26} color={colors.primary} />
                      </View>
                      <View>
                        <View className="flex-row items-center gap-2">
                          <Text className="font-bold text-xl">Seller Pro</Text>
                          <View className="bg-primary px-2 py-0.5 rounded-full">
                            <Text className="text-[10px] font-bold text-background">VERIFIED</Text>
                          </View>
                        </View>
                        <Text className="text-muted-foreground text-sm">Premium seller since 2024</Text>
                      </View>
                    </View>
                  </View>
                </View>
              </View>

              {/* Stats Section - Redesigned */}
              <View>
                <Text className="text-sm font-bold text-muted-foreground mb-3 px-1 uppercase tracking-wider">Your Stats</Text>
                <View className={`rounded-2xl ${isDarkMode ? 'bg-card' : 'bg-white'} border border-border overflow-hidden`}>
                  {/* Stat Row 1 */}
                  <View className="flex-row items-center p-4 border-b border-border/50">
                    <View className="w-14 h-14 rounded-2xl bg-blue-500/10 items-center justify-center mr-4">
                      <Home size={26} color="#3B82F6" />
                    </View>
                    <View className="flex-1">
                      <Text className="text-xs text-muted-foreground uppercase tracking-wide">Active Listings</Text>
                      <Text className="text-2xl font-bold mt-0.5">12</Text>
                    </View>
                    <View className="bg-blue-500/10 px-3 py-1.5 rounded-full">
                      <Text className="text-blue-500 text-xs font-semibold">+2 this week</Text>
                    </View>
                  </View>

                  {/* Stat Row 2 */}
                  <View className="flex-row items-center p-4 border-b border-border/50">
                    <View className="w-14 h-14 rounded-2xl bg-purple-500/10 items-center justify-center mr-4">
                      <Eye size={26} color="#A855F7" />
                    </View>
                    <View className="flex-1">
                      <Text className="text-xs text-muted-foreground uppercase tracking-wide">Total Views</Text>
                      <Text className="text-2xl font-bold mt-0.5">1,247</Text>
                    </View>
                    <View className="bg-green-500/10 px-3 py-1.5 rounded-full">
                      <Text className="text-green-500 text-xs font-semibold">↑ 12%</Text>
                    </View>
                  </View>

                  {/* Stat Row 3 */}
                  <View className="flex-row items-center p-4">
                    <View className="w-14 h-14 rounded-2xl bg-green-500/10 items-center justify-center mr-4">
                      <TrendingUp size={26} color="#22C55E" />
                    </View>
                    <View className="flex-1">
                      <Text className="text-xs text-muted-foreground uppercase tracking-wide">Properties Sold</Text>
                      <Text className="text-2xl font-bold mt-0.5">3</Text>
                    </View>
                    <View className="bg-amber-500/10 px-3 py-1.5 rounded-full">
                      <Text className="text-amber-500 text-xs font-semibold">$245k total</Text>
                    </View>
                  </View>
                </View>
              </View>

              {/* Subscription Card */}
              <View className={`rounded-2xl overflow-hidden border ${subscription.active ? 'border-amber-500/30' : 'border-border'}`}>
                <View className={`${isDarkMode ? 'bg-amber-500/10' : 'bg-amber-50'} p-4`}>
                  <View className="flex-row items-center justify-between mb-4">
                    <View className="flex-row items-center gap-3">
                      <View className={`w-12 h-12 rounded-xl ${isDarkMode ? 'bg-amber-500/20' : 'bg-amber-500/10'} items-center justify-center`}>
                        <Crown size={24} color="#F59E0B" />
                      </View>
                      <View>
                        <View className="flex-row items-center gap-2">
                          <Text className="font-bold text-lg">{getPlanLabel(subscription.plan_type)} Plan</Text>
                          {subscription.active && (
                            <View className="bg-green-500 px-2 py-0.5 rounded-full">
                              <Text className="text-[10px] font-bold text-white">ACTIVE</Text>
                            </View>
                          )}
                        </View>
                        <Text className="text-muted-foreground text-sm">${subscription.price}/month</Text>
                      </View>
                    </View>
                  </View>

                  {/* Subscription Details */}
                  <View className={`rounded-xl p-3 ${isDarkMode ? 'bg-card/50' : 'bg-white/80'}`}>
                    <View className="flex-row justify-between items-center">
                      <View className="flex-row items-center gap-2">
                        <Calendar size={16} color={isDarkMode ? '#9CA3AF' : '#6B7280'} />
                        <Text className="text-sm text-muted-foreground">Renews</Text>
                      </View>
                      <Text className="font-medium">{formatDate(subscription.end_date)}</Text>
                    </View>
                    <View className="h-px bg-border/50 my-2" />
                    <View className="flex-row justify-between items-center">
                      <View className="flex-row items-center gap-2">
                        <CreditCard size={16} color={isDarkMode ? '#9CA3AF' : '#6B7280'} />
                        <Text className="text-sm text-muted-foreground">Days Remaining</Text>
                      </View>
                      <Text className={`font-bold ${getDaysRemaining() < 7 ? 'text-red-500' : 'text-green-500'}`}>
                        {getDaysRemaining()} days
                      </Text>
                    </View>
                  </View>

                  {/* Manage Subscription Button */}
                  <Button
                    variant="outline"
                    className="mt-3 rounded-xl border-amber-500/30"
                    onPress={() => Alert.alert('Coming Soon', 'Subscription management will be available soon!')}
                  >
                    <Text className="font-medium text-amber-600 dark:text-amber-400">Manage Subscription</Text>
                  </Button>
                </View>
              </View>

              {/* Quick Actions - Modern Style */}
              <View>
                <Text className="text-sm font-bold text-muted-foreground mb-3 px-1 uppercase tracking-wider">Quick Actions</Text>
                <View className="gap-3">
                  {/* Add New Property - Primary CTA */}
                  <Button
                    className="h-auto py-4 px-5 rounded-2xl bg-primary flex-row items-center justify-between"
                    onPress={() => router.push('/property/create')}
                  >
                    <View className="flex-row items-center gap-3">
                      <View className="w-11 h-11 rounded-xl bg-white/20 items-center justify-center">
                        <Plus size={22} color={isDarkMode ? '#000' : '#fff'} />
                      </View>
                      <View>
                        <Text className="font-bold text-base ">List New Property</Text>
                        <Text className="text-xs">Add your property to marketplace</Text>
                      </View>
                    </View>
                    <ChevronRight size={20} color={isDarkMode ? '#000' : '#fff'} />
                  </Button>

                  {/* Secondary Actions Row */}
                  <View className="flex-row gap-3">
                    <Button
                      variant="outline"
                      className="flex-1 h-auto py-4 rounded-2xl border-border"
                      onPress={() => router.push('/property/my-properties')}
                    >
                      <View className="items-center gap-2">
                        <View className={`w-10 h-10 rounded-xl ${isDarkMode ? 'bg-blue-500/20' : 'bg-blue-500/10'} items-center justify-center`}>
                          <Home size={18} color="#3B82F6" />
                        </View>
                        <Text className="text-sm font-medium">My Properties</Text>
                      </View>
                    </Button>
                    <Button
                      variant="outline"
                      className="flex-1 h-auto py-4 rounded-2xl border-border"
                      onPress={() => Alert.alert('Coming Soon', 'Analytics feature will be implemented soon!')}
                    >
                      <View className="items-center gap-2">
                        <View className={`w-10 h-10 rounded-xl ${isDarkMode ? 'bg-green-500/20' : 'bg-green-500/10'} items-center justify-center`}>
                          <TrendingUp size={18} color="#22C55E" />
                        </View>
                        <Text className="text-sm font-medium">Analytics</Text>
                      </View>
                    </Button>
                  </View>
                </View>
              </View>
            </View>
          ) : (
            /* Become a Seller Banner */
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
          )}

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
                icon={MessageSquare}
                title="My Requests"
                onPress={() => router.push('/profile/my-requests')}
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
