import { View, ScrollView, ActivityIndicator } from 'react-native';
import { Stack, router } from 'expo-router';
import { Text } from '@/components/ui/text';
import { Button } from '@/components/ui/button';
import { SafeAreaView } from '@/components/ui/safe-area-view';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Toast } from 'toastify-react-native';
import { useQueryClient } from '@tanstack/react-query';
import useAuth from '@/lib/feature/User/store/useAuth';
import { UserService } from '@/lib/feature/User/api';
import { UpdateProfileFormData, updateProfileSchema } from '@/lib/feature/User/types/auth';
import { Input } from '@/components/ui/input';
import { useState } from 'react';
import { useUniwind } from 'uniwind';
import { CountrySelect, ProvinceSelect, CitySelect } from '@/lib/feature/Essentials/components';

export default function EditProfile() {
    const { user, setUser } = useAuth();
    const { theme } = useUniwind();
    const isDarkMode = theme === 'dark';
    const queryClient = useQueryClient();
    const [isSubmitting, setIsSubmitting] = useState(false);

    const { control, handleSubmit, formState: { errors }, setValue, watch } = useForm<UpdateProfileFormData>({
        resolver: zodResolver(updateProfileSchema),
        defaultValues: {
            username: user?.username || '',
            email: user?.email || '',
            country_id: user?.country?.id,
            province_id: user?.province?.id,
            city_id: user?.city?.id,
        }
    });

    const selectedCountryId = watch('country_id');
    const selectedProvinceId = watch('province_id');
    const selectedCityId = watch('city_id');

    const onSubmit = async (data: UpdateProfileFormData) => {
        setIsSubmitting(true);
        try {
            const updatedUser = await UserService.updateProfile({
                username: data.username,
                email: data.email,
                country_id: data.country_id,
                province_id: data.province_id,
                city_id: data.city_id,
            });

            setUser(updatedUser);
            // Invalidate user query to refresh data elsewhere
            queryClient.invalidateQueries({ queryKey: ['user'] });

            Toast.success('Profile updated successfully');
            router.back();
        } catch (error: any) {
            console.error('Update profile error:', error);
            const message = error.response?.data?.message || 'Failed to update profile. Please try again.';
            Toast.error(message);
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <SafeAreaView className="flex-1 bg-background">
            <Stack.Screen
                options={{
                    headerShown: true,
                    title: 'Personal Information',
                    headerBackTitle: 'Profile',
                }}
            />

            <ScrollView className="flex-1 px-4 py-6" contentContainerClassName="gap-6 pb-10">

                {/* Username Request */}
                <View className="gap-2">
                    <Text className="text-sm font-medium text-foreground ml-1">Username</Text>
                    <Controller
                        control={control}
                        name="username"
                        render={({ field: { onChange, onBlur, value } }) => (
                            <View>
                                <Input
                                    placeholder="Username"
                                    onBlur={onBlur}
                                    onChangeText={onChange}
                                    value={value}
                                    autoCapitalize="none"
                                />
                                {errors.username && <Text className="text-xs text-destructive ml-1">{errors.username.message}</Text>}
                            </View>
                        )}
                    />
                </View>

                {/* Email */}
                <View className="gap-2">
                    <Controller
                        control={control}
                        name="email"
                        render={({ field: { onChange, onBlur, value } }) => (
                            <View>
                                <Input
                                    placeholder="Email address"
                                    onBlur={onBlur}
                                    onChangeText={onChange}
                                    value={value}
                                    keyboardType="email-address"
                                    autoCapitalize="none"
                                />
                                {errors.email && <Text className="text-xs text-destructive ml-1">{errors.email.message}</Text>}
                            </View>
                        )}
                    />
                </View>

                <View className="gap-4 pt-2">
                    <CountrySelect
                        value={selectedCountryId}
                        onValueChange={(value) => {
                            setValue('country_id', value, { shouldValidate: true });
                            // Reset dependent fields
                            setValue('province_id', undefined);
                            setValue('city_id', undefined);
                        }}
                    />
                    {errors.country_id && <Text className="text-xs text-destructive ml-1">{errors.country_id.message}</Text>}

                    <ProvinceSelect
                        value={selectedProvinceId}
                        onValueChange={(value) => {
                            setValue('province_id', value, { shouldValidate: true });
                            // Reset dependent field
                            setValue('city_id', undefined);
                        }}
                    />
                    {errors.province_id && <Text className="text-xs text-destructive ml-1">{errors.province_id.message}</Text>}

                    <CitySelect
                        value={selectedCityId}
                        onValueChange={(value) => setValue('city_id', value, { shouldValidate: true })}
                        disabled={!selectedProvinceId}
                        regionId={selectedProvinceId}
                    />
                    {errors.city_id && <Text className="text-xs text-destructive ml-1">{errors.city_id.message}</Text>}
                </View>

                <Button
                    className="mt-6 h-12"
                    onPress={handleSubmit(onSubmit)}
                    disabled={isSubmitting}
                >
                    {isSubmitting ? (
                        <ActivityIndicator color={isDarkMode ? 'black' : 'white'} />
                    ) : (
                        <Text className="font-bold text-base">Save Changes</Text>
                    )}
                </Button>

            </ScrollView>
        </SafeAreaView>
    );
}
