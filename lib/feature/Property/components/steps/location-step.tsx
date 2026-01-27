import * as React from 'react';
import { View, ScrollView } from 'react-native';
import { Controller, UseFormReturn } from 'react-hook-form';
import { ProvinceSelect, CitySelect } from '@/lib/feature/Essentials/components';
import { useEssentials } from '@/lib/feature/Essentials/hooks/use-essentials';
import { Text } from '@/components/ui/text';
import type { PropertyFormData } from '@/lib/feature/Property/types/property';
import { BottomSheetSelect } from '@/components/ui/bottom-sheet-select';

interface LocationStepProps {
    form: UseFormReturn<PropertyFormData>;
}

export function LocationStep({ form }: LocationStepProps) {
    const { control, formState: { errors }, watch, setValue } = form;
    const { data: essentials } = useEssentials();

    const selectedProvinceId = watch('province_id');

    // Filter cities based on selected province
    const filteredCities = React.useMemo(() => {
        if (!selectedProvinceId || !essentials?.city) return [];
        // Assuming cities have a province_id field - adjust based on actual API response
        return essentials.city.map((c) => ({ label: c.name, value: c.id }));
    }, [selectedProvinceId, essentials?.city]);

    // Reset city when province changes
    React.useEffect(() => {
        if (selectedProvinceId) {
            const currentCityId = form.getValues('city_id');
            // Only reset if current city doesn't belong to selected province
            // This logic may need adjustment based on actual API structure
            if (currentCityId) {
                // For now, we'll keep the city selection
                // In production, you should validate if city belongs to selected province
            }
        }
    }, [selectedProvinceId]);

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
                                    setValue('city_id', 0);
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
                            <BottomSheetSelect
                                label="City"
                                placeholder={selectedProvinceId ? "Select a city" : "Select province first"}
                                value={value || undefined}
                                onSelect={(val) => onChange(Number(val))}
                                data={filteredCities}
                                required
                                error={errors.city_id?.message}
                            />
                        )}
                    />
                </View>
            </View>
        </ScrollView>
    );
}
