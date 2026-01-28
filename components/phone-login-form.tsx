import { Button } from '@/components/ui/button';
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/components/ui/card';
import { Text } from '@/components/ui/text';
import useLogin from '@/lib/feature/User/hooks/use-login';
import {
    phoneLoginSchema,
    PhoneLoginFormData,
} from '@/lib/feature/User/types/auth';
import { useRequestCheck } from '@/lib/shared/hooks/use-request-check';
import { zodResolver } from '@hookform/resolvers/zod';
import { useTheme } from '@react-navigation/native';
import { router } from 'expo-router';
import { useState } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { View, Platform, KeyboardAvoidingView } from 'react-native';
import { PhoneInput, CountryCode, isValidNumber } from 'react-native-phone-entry';

// Theme for PhoneInput styling (dark mode support)
const getPhoneInputTheme = (isDark: boolean) => ({
    containerStyle: {
        backgroundColor: isDark ? 'rgba(255, 255, 255, 0.05)' : '#f7f7f7',
        borderRadius: 8,
        borderWidth: 1,
        borderColor: isDark ? 'rgba(255, 255, 255, 0.1)' : '#e5e5e5',
    },
    textInputStyle: {
        color: isDark ? '#fafafa' : '#171717',
    },
    codeTextStyle: {
        color: isDark ? '#fafafa' : '#171717',
    },
    flagButtonStyle: {
        backgroundColor: 'transparent',
    },
    dropDownImageStyle: {
        tintColor: isDark ? '#fafafa' : '#171717',
    },
    enableDarkTheme: isDark,
});

// Get cursor/selection color based on theme
const getCursorColor = (isDark: boolean) => isDark ? '#fafafa' : '#171717';

export function PhoneLoginForm() {
    const { dark } = useTheme();
    const phoneInputTheme = getPhoneInputTheme(dark);
    const loginMutation = useLogin();

    const [countryCode, setCountryCode] = useState<CountryCode>('IQ');

    const {
        control,
        handleSubmit,
        formState: { errors, isSubmitting },
        setError,
    } = useForm<PhoneLoginFormData>({
        resolver: zodResolver(phoneLoginSchema),
        defaultValues: {
            phoneNumber: '',
            countryCode: 'IQ',
        },
    });

    function onSubmit(data: PhoneLoginFormData) {
        // Validate phone number using selected country
        if (!isValidNumber(data.phoneNumber, countryCode)) {
            setError('phoneNumber', {
                type: 'manual',
                message: 'Please enter a valid phone number',
            });
            return;
        }

        // For now, just log the value
        console.log('Phone Login Data:', {
            phoneNumber: data.phoneNumber,
            countryCode: countryCode,
            isValid: isValidNumber(data.phoneNumber, countryCode),
        });
        loginMutation.mutate({
            phone_number: data.phoneNumber,
        });
    }

    useRequestCheck({
        service: loginMutation,
        extraCallableOnSuccess: () => {
            // Navigate to verify page with the token from login response
            const token = loginMutation.data?.token;
            if (token) {
                router.push(`/(app)/auth/verify/${token}` as any);
            }
        },
    })

    return (
        <KeyboardAvoidingView className="flex-1 justify-center">
            <View className="gap-6">
                <Card className="border-border/0 sm:border-border shadow-none sm:shadow-sm sm:shadow-black/5">
                    <CardHeader>
                        <CardTitle className="text-center text-xl sm:text-left">
                            Sign in to your account
                        </CardTitle>
                        <CardDescription className="text-center sm:text-left">
                            Enter your phone number to continue
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="gap-6">
                        <View className="gap-6">
                            <View className="gap-1.5">
                                <Text className="text-sm font-medium">Phone Number</Text>
                                <Controller
                                    control={control}
                                    name="phoneNumber"
                                    render={({ field: { onChange, value } }) => (
                                        <PhoneInput
                                            defaultValues={{
                                                countryCode: 'IQ',
                                                callingCode: '+964',
                                                phoneNumber: value || '+964',
                                            }}
                                            disabled={loginMutation.isPending}
                                            theme={phoneInputTheme}
                                            maskInputProps={{
                                                cursorColor: getCursorColor(dark),
                                                selectionColor: getCursorColor(dark),
                                            }}
                                            // Restrict to GB and IQ only
                                            countryPickerProps={{
                                                countryCodes: ['GB', 'IQ'],
                                                withCloseButton: true,
                                                // @ts-ignore - closeButtonStyle exists in library but types might be mismatched
                                                closeButtonStyle: {
                                                    marginTop: Platform.OS === 'android' ? 50 : 0,
                                                    marginLeft: 16,
                                                },


                                                // @ts-ignore - flatListProps requires data/renderItem but library handles it
                                                flatListProps: {
                                                    contentContainerStyle: {
                                                        paddingTop: Platform.OS === 'android' ? 20 : 0,
                                                    }
                                                },
                                                filterProps: {
                                                    style: {
                                                        marginTop: Platform.OS === 'android' ? 50 : 0,
                                                        height: 50,
                                                    },
                                                    placeholder: "Search country..."
                                                },
                                                modalProps: {
                                                    statusBarTranslucent: true,
                                                    animationType: 'slide',
                                                }
                                            }}
                                            onChangeText={(text) => {
                                                onChange(text);
                                                console.log(
                                                    'Phone number:',
                                                    text,
                                                    'isValidNumber:',
                                                    isValidNumber(text, countryCode)
                                                );
                                            }}
                                            onChangeCountry={(country) => {
                                                console.log('Country:', country);
                                                setCountryCode(country.cca2);
                                            }}
                                        />
                                    )}
                                />
                                {errors.phoneNumber && (
                                    <Text className="text-destructive text-sm">
                                        {errors.phoneNumber.message}
                                    </Text>
                                )}
                            </View>
                            <Button
                                className="w-full"
                                onPress={handleSubmit(onSubmit)}
                                disabled={isSubmitting || loginMutation.isPending}
                            >
                                <Text>Continue</Text>
                            </Button>
                        </View>
                    </CardContent>
                </Card>
            </View>
        </KeyboardAvoidingView>
    );
}
