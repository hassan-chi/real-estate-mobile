import React, { useEffect, useState } from 'react';
import { View, Pressable, LayoutChangeEvent, StyleProp, ViewStyle } from 'react-native';
import { Tabs } from 'expo-router';
import type { BottomTabBarProps } from '@react-navigation/bottom-tabs';
import { HomeIcon, SearchIcon, UserIcon } from 'lucide-react-native';
import { useTheme } from '@react-navigation/native';
import Animated, { useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';
import { ThemeToggle } from '@/components/ui/theme-toggle';

const TAB_HEIGHT = 65;
const PILL_SIZE = 44;
const PILL_TOP = 10;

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
    left: 20,
    right: 20,
    bottom: 20,
    height: TAB_HEIGHT,
    paddingTop: 0,
    paddingBottom: 10,
    borderRadius: 20,
    backgroundColor: colors.background,

    // border for dark mode visibility (also ok for light mode)
    borderWidth: 1,
    borderColor: dark ? 'rgba(255,255,255,0.18)' : 'rgba(0,0,0,0.08)',

    // shadow only in light mode
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: dark ? 0 : 0.25,
    shadowRadius: dark ? 0 : 3.84,
    elevation: dark ? 0 : 5,

    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
  };

  return (
    <View style={containerStyle}>
      {/* Sliding active background */}
      <Animated.View
        style={[
          {
            position: 'absolute',
            top: PILL_TOP,
            left: 0,
            width: PILL_SIZE,
            height: PILL_SIZE,
            borderRadius: 999,
            backgroundColor: colors.primary,
          },
          pillStyle,
        ]}
      />

      {state.routes.map((route, index) => {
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
            navigation.navigate(route.name as never);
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
            }}
            accessibilityRole="button"
            accessibilityState={isFocused ? { selected: true } : {}}>
            <View style={{ padding: 8, borderRadius: 50, marginTop: 10 }}>
              <IconComp color={isFocused ? colors.background : colors.text} size={24} />
            </View>
          </Pressable>
        );
      })}
    </View>
  );
}

export default function TabsLayout() {
  const { colors, dark } = useTheme();
  return (
    <Tabs
      screenOptions={{
        headerShown: true,
        headerRight: () => <ThemeToggle />,
        headerStyle: {
          height: 80,
          backgroundColor: colors.background
        },
      }}
      tabBar={(props) => <CustomTabBar {...props} />}>
      <Tabs.Screen name="index" options={{ title: 'Home' }} />
      <Tabs.Screen name="search" options={{ title: 'Search' }} />
      <Tabs.Screen name="profile" options={{ title: 'Profile' }} />
    </Tabs>
  );
}
