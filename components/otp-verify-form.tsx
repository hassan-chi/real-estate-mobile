import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Text } from '@/components/ui/text';
import useVerify from '@/lib/feature/User/hooks/use-verify';
import { useRequestCheck } from '@/lib/shared/hooks/use-request-check';
import { useTheme } from '@react-navigation/native';
import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { View } from 'react-native';
import { OtpInput } from 'react-native-otp-entry';
import useLogin from '@/lib/feature/User/hooks/use-login';
import useAuth from '@/lib/feature/User/store/useAuth';
import axiosInstance from '@/lib/core/api/client';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { OneSignal } from 'react-native-onesignal';
import { Toast } from 'toastify-react-native';

export function OtpVerifyForm() {
  const { setIsAuthenticated } = useAuth();
  const { dark } = useTheme();
  const { token: pageToken, phone_number } = useLocalSearchParams<{
    token: string;
    phone_number: string;
  }>();
  const [otp, setOtp] = useState('');
  const [isComplete, setIsComplete] = useState(false);
  const [token, setToken] = useState<string>(pageToken);
  const loginMutation = useLogin();
  const verifyMutation = useVerify();

  function onSubmit() {
    if (!token || otp.length !== 5) {
      return;
    }
    verifyMutation.mutate({
      token: token,
      code: otp,
    });
  }

  useRequestCheck({
    service: verifyMutation,
    successMsg: 'Verification successful!',
    extraCallableOnSuccess: () => {
      // Navigate to home or complete profile
      setIsAuthenticated(true);
      AsyncStorage.setItem('@userToken', JSON.stringify({ token: verifyMutation.data?.token }));
      axiosInstance.defaults.headers.common['Authorization'] =
        `Bearer ${verifyMutation.data?.token}`;
      if (verifyMutation.data?.user_id) {
        OneSignal.login(verifyMutation.data.user_id.toString());
      }
      router.replace('/');
    },
    extraCallableOnError() {
      Toast.error(verifyMutation.error?.data?.message);
    },
  });

  useRequestCheck({
    service: loginMutation,
    successMsg: 'A new Code Has Been Sent',
    extraCallableOnSuccess: () => {
      setToken(loginMutation.data?.token as string);
    },
    extraCallableOnError() {
      Toast.error(loginMutation.error?.data?.message);
    },
  });

  return (
    <View className="gap-6">
      <Card className="border-border/0 sm:border-border shadow-none sm:shadow-sm sm:shadow-black/5">
        <CardHeader>
          <CardTitle className="text-center text-xl sm:text-left">Verify your phone</CardTitle>
          <CardDescription className="text-center sm:text-left">
            Enter the 6-digit code sent to your phone
          </CardDescription>
        </CardHeader>
        <CardContent className="gap-6">
          <View className="gap-6">
            <View className="gap-4">
              <OtpInput
                numberOfDigits={5}
                focusColor={dark ? '#fafafa' : '#171717'}
                autoFocus
                disabled={verifyMutation.isPending}
                onTextChange={(text) => {
                  setOtp(text);
                  setIsComplete(text.length === 6);
                }}
                onFilled={(code) => {
                  console.log('OTP filled:', code);
                  setOtp(code);
                  setIsComplete(true);
                }}
                theme={{
                  containerStyle: {
                    gap: 8,
                  },
                  pinCodeContainerStyle: {
                    backgroundColor: dark ? 'rgba(255, 255, 255, 0.05)' : '#f7f7f7',
                    borderColor: dark ? 'rgba(255, 255, 255, 0.1)' : '#e5e5e5',
                    borderWidth: 1,
                    borderRadius: 8,
                    width: 48,
                    height: 56,
                  },
                  focusedPinCodeContainerStyle: {
                    borderColor: dark ? '#fafafa' : '#171717',
                    borderWidth: 2,
                  },
                  pinCodeTextStyle: {
                    color: dark ? '#fafafa' : '#171717',
                    fontSize: 24,
                    fontWeight: '600',
                  },
                }}
              />
            </View>
            <Button
              className="w-full"
              onPress={onSubmit}
              disabled={!isComplete || verifyMutation.isPending}>
              <Text>{verifyMutation.isPending ? 'Verifying...' : 'Verify'}</Text>
            </Button>
            <View className={"flex flex-row justify-center items-center gap-2 mt-4 sm:mt-0"}>
              <Text className="text-center text-sm">Didn't receive the code? </Text>
              <Button
                variant="secondary"
                className="text-foreground underline"
                onPress={() => {
                  // TODO: Resend code logic
                  loginMutation.mutate({
                    phone_number: phone_number!,
                  });
                }}
                disabled={loginMutation.isPending}>
                <Text>Resend</Text>
              </Button>
            </View>
          </View>
        </CardContent>
      </Card>
    </View>
  );
}
