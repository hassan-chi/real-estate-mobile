import * as React from 'react';
import { View, ScrollView } from 'react-native';
import { Controller, UseFormReturn } from 'react-hook-form';
import { ProvinceSelect, CitySelect } from '@/lib/feature/Essentials/components';
import { useEssentials } from '@/lib/feature/Essentials/hooks/use-essentials';
import { Text } from '@/components/ui/text';
import type { PropertyFormData } from '@/lib/feature/Property/types/property';

interface LocationStepProps {
    form: UseFormReturn<PropertyFormData>;
}

export function LocationStep({ form }: LocationStepProps) {
    const { control, formState: { errors }, watch, setValue } = form;

    return (
        <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
            <View className="gap-5">
                {/* Province */}
                <View>
                    <Controller
                        control={control}
                        name="province_id"
                        render={({ field: { onChange, value } }) => (
                            <ProvinceSelect
                                value={value}
                                onValueChange={(val) => {
                                    onChange(val);
                                    // Reset city when province changes
                                    setValue('city_id', null);
                                }}
                                required
                            />
                        )}
                    />
                    {errors.province_id && (
                        <Text className="text-destructive text-sm mt-1">
                            {errors.province_id.message}
                        </Text>
                    )}
                </View>

                {/* City - dependent on province */}
                <View>
                    <Controller
                        control={control}
                        name="city_id"
                        render={({ field: { onChange, value } }) => (
                            <CitySelect
                                value={value}
                                onValueChange={(val) => {
                                    onChange(val);
                                }}
                                regionId={form.getValues("province_id")}
                                required
                                disabled={!form.getValues("province_id")}
                            />
                        )}
                    />
                </View>
            </View>
        </ScrollView>
    );
}
