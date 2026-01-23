import React from 'react';
import { SafeAreaView } from '@/components/ui/safe-area-view';
import { PhoneLoginForm } from '@/components/phone-login-form';
import { Stack, useRouter } from 'expo-router';
import { TouchableOpacity } from 'react-native';
import { ArrowLeft } from 'lucide-react-native';
import { useUniwind } from 'uniwind';

export default function Login() {
  const router = useRouter();
  const { theme } = useUniwind();
  const isDarkMode = theme === 'dark';

  return (
    <SafeAreaView className={"justify-center p-4"}>
      <Stack.Screen options={{
        headerBackTitle: "back",
        headerLeft: () => (
          <TouchableOpacity
            onPress={() => {
              if (router.canGoBack()) {
                router.back();
              } else {
                router.replace('/');
              }
            }}
            className="mr-4 p-1"
            hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
          >
            <ArrowLeft size={24} color={isDarkMode ? "#fff" : "#000"} />
          </TouchableOpacity>
        )
      }} />
      <PhoneLoginForm />
    </SafeAreaView>
  );
}
