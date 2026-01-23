import React, { useEffect, useState } from 'react';
import { View, ScrollView, Platform, KeyboardAvoidingView } from 'react-native';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useRouter } from 'expo-router';
import { Toast } from 'toastify-react-native';
import { completeProfileSchema, CompleteProfileFormData } from '@/lib/feature/User/types/auth';
import useComplete from '@/lib/feature/User/hooks/use-complete';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Text } from '@/components/ui/text';
import { CountrySelect, ProvinceSelect, CitySelect } from '@/lib/feature/Essentials/components';
import useAuth from '@/lib/feature/User/store/useAuth';

export function CompleteProfileForm() {
    const router = useRouter();
    const completeProfile = useComplete();
    const { queryClient } = useAuth();

    const {
        control,
        handleSubmit,
        formState: { errors },
        setValue,
        watch,
    } = useForm<CompleteProfileFormData>({
        resolver: zodResolver(completeProfileSchema),
        defaultValues: {
            username: '',
            email: '',
        },
    });

    const selectedCountry = watch('country_id');
    const selectedProvince = watch('province_id');
    const selectedCity = watch('city_id');

    const onSubmit = (data: CompleteProfileFormData) => {
        completeProfile.mutate(
            {
                username: data.username,
                email: data.email || undefined,
                country_id: data.country_id,
                province_id: data.province_id,
                city_id: data.city_id,
            },
            {
                onSuccess: async () => {
                    Toast.success('Profile completed successfully!');
                    // Await the refetch to ensure we have fresh data before redirecting
                    await queryClient?.invalidateQueries({ queryKey: ['user'] });
                    await queryClient?.refetchQueries({ queryKey: ['user'] });
                    router.replace('/');
                },
                onError: (error) => {
                    Toast.error(error.data?.message || 'Failed to complete profile');
                },
            }
        );
    };
    // Removed redundant useEffect to avoid double logic

    return (
        <KeyboardAvoidingView
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            className="flex-1">
            <ScrollView className="flex-1 p-6" showsVerticalScrollIndicator={false}>
                <View className="gap-6">
                    {/* Username Input */}
                    <View className="gap-2">
                        <Text className="text-sm font-medium">Username *</Text>
                        <Controller
                            control={control}
                            name="username"
                            render={({ field: { onChange, onBlur, value } }) => (
                                <Input
                                    placeholder="Enter your username"
                                    onBlur={onBlur}
                                    onChangeText={onChange}
                                    value={value}
                                    autoCapitalize="none"
                                    editable={!completeProfile.isPending}
                                />
                            )}
                        />
                        {errors.username && (
                            <Text className="text-destructive text-sm">{errors.username.message}</Text>
                        )}
                    </View>

                    {/* Email Input (Optional) */}
                    <View className="gap-2">
                        <Text className="text-sm font-medium">Email (Optional)</Text>
                        <Controller
                            control={control}
                            name="email"
                            render={({ field: { onChange, onBlur, value } }) => (
                                <Input
                                    placeholder="Enter your email"
                                    onBlur={onBlur}
                                    onChangeText={onChange}
                                    value={value}
                                    keyboardType="email-address"
                                    autoCapitalize="none"
                                    editable={!completeProfile.isPending}
                                />
                            )}
                        />
                        {errors.email && (
                            <Text className="text-destructive text-sm">{errors.email.message}</Text>
                        )}
                    </View>

                    {/* Country Select */}
                    <View>
                        <CountrySelect
                            value={selectedCountry}
                            onValueChange={(value) => setValue('country_id', value, { shouldValidate: true })}
                            required={true}
                        />
                        {errors.country_id && (
                            <Text className="text-destructive mt-1 text-sm">{errors.country_id.message}</Text>
                        )}
                    </View>

                    {/* Province Select */}
                    <View>
                        <ProvinceSelect
                            value={selectedProvince}
                            onValueChange={(value) => setValue('province_id', value, { shouldValidate: true })}
                            required={true}
                        />
                        {errors.province_id && (
                            <Text className="text-destructive mt-1 text-sm">{errors.province_id.message}</Text>
                        )}
                    </View>

                    {/* City Select */}
                    <View>
                        <CitySelect
                            value={selectedCity}
                            onValueChange={(value) => setValue('city_id', value, { shouldValidate: true })}
                            required={true}
                        />
                        {errors.city_id && (
                            <Text className="text-destructive mt-1 text-sm">{errors.city_id.message}</Text>
                        )}
                    </View>

                    {/* Submit Button */}
                    <Button onPress={handleSubmit(onSubmit)} disabled={completeProfile.isPending} className="mt-4">
                        <Text>{completeProfile.isPending ? 'Completing...' : 'Complete Profile'}</Text>
                    </Button>
                </View>
            </ScrollView>
        </KeyboardAvoidingView>
    );
}
