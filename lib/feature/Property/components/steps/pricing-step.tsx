import * as React from 'react';
import { View, ScrollView, KeyboardAvoidingView, Platform, TextInput } from 'react-native';
import { Controller, UseFormReturn } from 'react-hook-form';
import { Text } from '@/components/ui/text';
import { CurrencySelect } from '@/lib/feature/Essentials/components';
import type { PropertyFormData } from '@/lib/feature/Property/types/property';
import { cn } from '@/lib/utils';
import { useUniwind } from 'uniwind';

interface PricingStepProps {
    form: UseFormReturn<PropertyFormData>;
}

export function PricingStep({ form }: PricingStepProps) {
    const { control, formState: { errors } } = form;
    const { theme } = useUniwind();
    const isDarkMode = theme === 'dark';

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
                            )}
                        />
                        {errors.price && (
                            <Text className="text-destructive text-sm">{errors.price.message}</Text>
                        )}
                    </View>

                    {/* Currency */}
                    <View>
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
                </View>
            </ScrollView>
        </KeyboardAvoidingView>
    );
}
