import { Stack } from 'expo-router';
import { ThemeToggle } from '@/components/ui/theme-toggle';

const Layout = () => {
  return (
    <Stack
      screenOptions={{
        headerShown: true,
        headerBackTitle: 'back',
      }}>
      <Stack.Screen name="login" options={{ title: 'Login' }} />
      <Stack.Screen name="verify/[token]" options={{ title: 'Verify' }} />
    </Stack>
  );
};

export default Layout;
