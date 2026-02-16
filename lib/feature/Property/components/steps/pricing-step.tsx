import * as React from 'react';
import { View, ScrollView, KeyboardAvoidingView, Platform, TextInput } from 'react-native';
import { Controller, UseFormReturn } from 'react-hook-form';
import { Text } from '@/components/ui/text';
import { CurrencySelect } from '@/lib/feature/Essentials/components';
import type { PropertyFormData } from '@/lib/feature/Property/types/property';
import { cn } from '@/lib/utils';
import { useUniwind } from 'uniwind';

import { Calculator } from 'lucide-react-native';
import { TouchableOpacity, ActivityIndicator } from 'react-native';
import { useValuation } from '@/lib/feature/Tools/hooks';
import { Toast } from 'toastify-react-native';

interface PricingStepProps {
    form: UseFormReturn<PropertyFormData>;
}

export function PricingStep({ form }: PricingStepProps) {
    const { control, formState: { errors }, getValues, setValue } = form;
    const { theme } = useUniwind();
    const isDarkMode = theme === 'dark';

    const { mutate: estimatePrice, isPending: isValuating } = useValuation();
    const values = getValues();

    const handleValuation = () => {
        estimatePrice({
            city_name: String(values.city_id),
            property_type: values.property_type,
            bedrooms: values.bedrooms,
            bathrooms: values.bathrooms,
            area: values.area,
            amenities: values.amenity_ids.map((id) => String(id)),
            description: values.description
        }, {
            onSuccess: (data) => {
                setValue('price', data.estimated_price);
                Toast.success(`Price estimated: ${data.estimated_price} ${data.currency}`);
            },
            onError: () => {
                Toast.error('Failed to estimate price. Please enter manually.');
            }
        });
    };

    return (
        <KeyboardAvoidingView
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            className="flex-1"
        >
            <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
                <View className="gap-5">
                    {/* Price */}
                    <View className="gap-2">
                        <Text className="text-sm font-medium">Price *</Text>
                        <Controller
                            control={control}
                            name="price"
                            render={({ field: { onChange, onBlur, value } }) => (
                                <View>
                                    <TextInput
                                        placeholder="Enter price"
                                        onBlur={onBlur}
                                        onChangeText={(text) => {
                                            const numValue = parseFloat(text) || 0;
                                            onChange(numValue);
                                        }}
                                        value={value ? String(value) : ''}
                                        keyboardType="numeric"
                                        className={cn(
                                            "h-10 rounded-md border px-3 bg-background",
                                            errors.price
                                                ? "border-destructive"
                                                : "border-input",
                                            isDarkMode ? "text-foreground" : "text-foreground"
                                        )}
                                        placeholderTextColor={isDarkMode ? "#525252" : "#9ca3af"}
                                    />
                                    {
                                        values.listing_type === 'sale' && (
                                            <View className="flex-row justify-end mt-2">
                                                <TouchableOpacity
                                                    onPress={handleValuation}
                                                    disabled={isValuating}
                                                    className="bg-primary/10 px-3 py-1.5 rounded-md flex-row items-center gap-1.5"
                                                >
                                                    {isValuating ? (
                                                        <ActivityIndicator size="small" color={isDarkMode ? '#fff' : '#000'} />
                                                    ) : (
                                                        <Calculator size={14} color={isDarkMode ? '#fff' : '#000'} />
                                                    )}
                                                    <Text className="text-xs font-semibold text-primary">
                                                        Estimate Price
                                                    </Text>
                                                </TouchableOpacity>
                                            </View>)
                                    }

                                </View>
                            )}
                        />
                        {errors.price && (
                            <Text className="text-destructive text-sm">{errors.price.message}</Text>
                        )}
                    </View>

                    {/* Currency */}
                    <Controller
                        control={control}
                        name="currency_id"
                        render={({ field: { onChange, value } }) => (
                            <CurrencySelect
                                value={value}
                                onValueChange={onChange}
                                required
                                error={errors.currency_id?.message}
                            />
                        )}
                    />
                </View>
            </ScrollView>
        </KeyboardAvoidingView>
    );
}
