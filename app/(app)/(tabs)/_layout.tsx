import React, { useCallback, useEffect, useState } from 'react';
import { View, Pressable, LayoutChangeEvent, StyleProp, ViewStyle, Platform, StyleSheet } from 'react-native';
import { Tabs, useFocusEffect } from 'expo-router';
import type { BottomTabBarProps } from '@react-navigation/bottom-tabs';
import { HomeIcon, SearchIcon, UserIcon } from 'lucide-react-native';
import { useTheme } from '@react-navigation/native';
import Animated, { useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';
import useAuth from '@/lib/feature/User/store/useAuth';
import useUser from '@/lib/feature/User/hooks/use-user';
import { useRequestCheck } from '@/lib/shared/hooks/use-request-check';
import { BlurView } from 'expo-blur';

const TAB_HEIGHT = 85;
const PILL_SIZE = 48; // Slightly larger for better icon fit
const PILL_TOP = 8; // Adjust based on new height

type LayoutMap = Record<number, { x: number; w: number }>;

function CustomTabBar({ state, descriptors, navigation }: BottomTabBarProps) {
  const { colors, dark } = useTheme();
  const [layouts, setLayouts] = useState<LayoutMap>({});
  const translateX = useSharedValue(0);

  useEffect(() => {
    const l = layouts[state.index];
    if (!l) return;

    const centerX = l.x + l.w / 2 - PILL_SIZE / 2;
    translateX.value = withTiming(centerX, { duration: 250 });
  }, [state.index, layouts, translateX]);

  const pillStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: translateX.value }],
  }));

  const containerStyle: StyleProp<ViewStyle> = {
    position: 'absolute',
    left: 16,
    right: 16,
    bottom: 20, // Lifted up slightly more
    height: TAB_HEIGHT,
    paddingTop: 8,
    paddingBottom: 8,
    borderRadius: 35,
    backgroundColor: dark ? 'rgba(0,0,0,0.75)' : 'rgba(255,255,255,0.85)',
    overflow: 'hidden',

    // border for dark mode visibility - increased contrast
    borderWidth: 1.5,
    borderColor: dark ? 'rgba(255,255,255,0.15)' : 'rgba(255,255,255,0.8)',

    // enhanced shadow - increased opacity and radius
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.3,
    shadowRadius: 24,
    elevation: 12,

    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
  };

  const renderTabs = () => (
    <>
      {/* Sliding active background */}
      <Animated.View
        style={[
          {
            position: 'absolute',
            top: PILL_TOP, // Adjusted top position
            left: 0,
            width: PILL_SIZE,
            height: PILL_SIZE,
            borderRadius: 20, // Softer radius
            backgroundColor: colors.primary,
          },
          pillStyle,
        ]}
      />

      {state.routes.map((route, index) => {
        const { options } = descriptors[route.key];
        const label =
          options.tabBarLabel !== undefined
            ? options.tabBarLabel
            : options.title !== undefined
              ? options.title
              : route.name;

        const isFocused = state.index === index;

        const onLayout = (e: LayoutChangeEvent) => {
          const { x, width } = e.nativeEvent.layout;
          setLayouts((prev) => ({ ...prev, [index]: { x, w: width } }));
        };

        const onPress = () => {
          const event = navigation.emit({
            type: 'tabPress',
            target: route.key,
            canPreventDefault: true,
          });

          if (!isFocused && !event.defaultPrevented) {
            navigation.navigate(route.name);
          }
        };

        const IconComp =
          route.name === 'index' ? HomeIcon : route.name === 'search' ? SearchIcon : UserIcon;

        return (
          <Pressable
            key={route.key}
            onPress={onPress}
            onLayout={onLayout}
            style={{
              flex: 1,
              alignItems: 'center',
              justifyContent: 'center',
              height: '100%',
              zIndex: 10,
              gap: 4
            }}
            accessibilityRole="button"
            accessibilityState={isFocused ? { selected: true } : {}}>
            <View style={{
              width: PILL_SIZE,
              height: PILL_SIZE,
              alignItems: 'center',
              justifyContent: 'center',
            }}>
              <IconComp color={isFocused ? colors.background : colors.text} size={24} />
            </View>
            <Animated.Text style={{
              fontSize: 11,
              fontWeight: '600',
              color: isFocused ? (dark ? '#fff' : '#000') : colors.text,
              opacity: isFocused ? 1 : 0.6
            }}>
              {label as string}
            </Animated.Text>
          </Pressable>
        );
      })}
    </>
  );

  if (Platform.OS === 'ios') {
    return (
      <View style={[containerStyle, { backgroundColor: 'transparent' }]}>
        <BlurView intensity={60} tint={dark ? 'dark' : 'light'} style={StyleSheet.absoluteFill} pointerEvents="none" />
        <View style={[StyleSheet.absoluteFill, { backgroundColor: dark ? 'rgba(0,0,0,0.5)' : 'rgba(255,255,255,0.6)' }]} pointerEvents="none" />
        {renderTabs()}
      </View>
    );
  }

  return (
    <View style={containerStyle}>
      {renderTabs()}
    </View>
  );
}

export default function TabsLayout() {
  const { colors, dark } = useTheme();
  const { setUser } = useAuth();
  const userQuery = useUser();
  useRequestCheck({
    service: userQuery,
    queryKey: ['users'],
    extraCallableOnSuccess: () => {
      if (userQuery.data) {
        setUser(userQuery.data);
      }
    },
  });

  useFocusEffect(
    useCallback(() => {
      userQuery.refetch();
    }, [])
  );
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        headerStyle: {
          height: 80,
          backgroundColor: colors.background,
        },
      }}
      tabBar={(props) => <CustomTabBar {...props} />}>
      <Tabs.Screen name="index" options={{ title: 'Home' }} />
      <Tabs.Screen name="search" options={{ title: 'Search' }} />
      <Tabs.Screen name="profile" options={{ title: 'Profile' }} />
    </Tabs>
  );
}
