import * as React from 'react';
import { View, ScrollView, KeyboardAvoidingView, Platform, TextInput, Switch } from 'react-native';
import { Controller, UseFormReturn } from 'react-hook-form';
import { Text } from '@/components/ui/text';
import { AmenitySelector } from '@/lib/feature/Essentials/components';
import type { PropertyFormData } from '@/lib/feature/Property/types/property';
import { cn } from '@/lib/utils';
import { useUniwind } from 'uniwind';

interface DetailsStepProps {
    form: UseFormReturn<PropertyFormData>;
}

export function DetailsStep({ form }: DetailsStepProps) {
    const { control, formState: { errors } } = form;
    const { theme } = useUniwind();
    const isDarkMode = theme === 'dark';

    const inputClassName = cn(
        "h-10 rounded-md border px-3 bg-background",
        "border-input",
        isDarkMode ? "text-foreground" : "text-foreground"
    );

    return (
        <KeyboardAvoidingView
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            className="flex-1"
        >
            <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
                <View className="gap-5">
                    {/* Bedrooms */}
                    <View className="gap-2">
                        <Text className="text-sm font-medium">Bedrooms *</Text>
                        <Controller
                            control={control}
                            name="bedrooms"
                            render={({ field: { onChange, onBlur, value } }) => (
                                <TextInput
                                    placeholder="Number of bedrooms"
                                    onBlur={onBlur}
                                    onChangeText={(text) => {
                                        const numValue = parseInt(text) || 0;
                                        onChange(numValue);
                                    }}
                                    value={value !== undefined ? String(value) : ''}
                                    keyboardType="numeric"
                                    className={cn(
                                        inputClassName,
                                        errors.bedrooms && "border-destructive"
                                    )}
                                    placeholderTextColor={isDarkMode ? "#525252" : "#9ca3af"}
                                />
                            )}
                        />
                        {errors.bedrooms && (
                            <Text className="text-destructive text-sm">{errors.bedrooms.message}</Text>
                        )}
                    </View>

                    {/* Bathrooms */}
                    <View className="gap-2">
                        <Text className="text-sm font-medium">Bathrooms *</Text>
                        <Controller
                            control={control}
                            name="bathrooms"
                            render={({ field: { onChange, onBlur, value } }) => (
                                <TextInput
                                    placeholder="Number of bathrooms"
                                    onBlur={onBlur}
                                    onChangeText={(text) => {
                                        const numValue = parseInt(text) || 0;
                                        onChange(numValue);
                                    }}
                                    value={value !== undefined ? String(value) : ''}
                                    keyboardType="numeric"
                                    className={cn(
                                        inputClassName,
                                        errors.bathrooms && "border-destructive"
                                    )}
                                    placeholderTextColor={isDarkMode ? "#525252" : "#9ca3af"}
                                />
                            )}
                        />
                        {errors.bathrooms && (
                            <Text className="text-destructive text-sm">{errors.bathrooms.message}</Text>
                        )}
                    </View>

                    {/* Restrooms */}
                    <View className="gap-2">
                        <Text className="text-sm font-medium">Restrooms</Text>
                        <Controller
                            control={control}
                            name="restrooms"
                            render={({ field: { onChange, onBlur, value } }) => (
                                <TextInput
                                    placeholder="Number of restrooms"
                                    onBlur={onBlur}
                                    onChangeText={(text) => {
                                        const numValue = parseInt(text) || 0;
                                        onChange(numValue);
                                    }}
                                    value={value !== undefined ? String(value) : ''}
                                    keyboardType="numeric"
                                    className={cn(
                                        inputClassName,
                                        errors.restrooms && "border-destructive"
                                    )}
                                    placeholderTextColor={isDarkMode ? "#525252" : "#9ca3af"}
                                />
                            )}
                        />
                        {errors.restrooms && (
                            <Text className="text-destructive text-sm">{errors.restrooms.message}</Text>
                        )}
                    </View>

                    {/* Balconies */}
                    <View className="gap-2">
                        <Text className="text-sm font-medium">Balconies</Text>
                        <Controller
                            control={control}
                            name="balconies"
                            render={({ field: { onChange, onBlur, value } }) => (
                                <TextInput
                                    placeholder="Number of balconies"
                                    onBlur={onBlur}
                                    onChangeText={(text) => {
                                        const numValue = parseInt(text) || 0;
                                        onChange(numValue);
                                    }}
                                    value={value !== undefined ? String(value) : ''}
                                    keyboardType="numeric"
                                    className={cn(
                                        inputClassName,
                                        errors.balconies && "border-destructive"
                                    )}
                                    placeholderTextColor={isDarkMode ? "#525252" : "#9ca3af"}
                                />
                            )}
                        />
                        {errors.balconies && (
                            <Text className="text-destructive text-sm">{errors.balconies.message}</Text>
                        )}
                    </View>

                    {/* Area */}
                    <View className="gap-2">
                        <Text className="text-sm font-medium">Area (sqm) *</Text>
                        <Controller
                            control={control}
                            name="area"
                            render={({ field: { onChange, onBlur, value } }) => (
                                <TextInput
                                    placeholder="Property area in square meters"
                                    onBlur={onBlur}
                                    onChangeText={(text) => {
                                        const numValue = parseFloat(text) || 0;
                                        onChange(numValue);
                                    }}
                                    value={value ? String(value) : ''}
                                    keyboardType="numeric"
                                    className={cn(
                                        inputClassName,
                                        errors.area && "border-destructive"
                                    )}
                                    placeholderTextColor={isDarkMode ? "#525252" : "#9ca3af"}
                                />
                            )}
                        />
                        {errors.area && (
                            <Text className="text-destructive text-sm">{errors.area.message}</Text>
                        )}
                    </View>

                    {/* Furnished */}
                    <View className="flex-row items-center justify-between py-2">
                        <Text className="text-sm font-medium">Furnished</Text>
                        <Controller
                            control={control}
                            name="furnished"
                            render={({ field: { onChange, value } }) => (
                                <Switch
                                    value={value || false}
                                    onValueChange={onChange}
                                    trackColor={{ false: isDarkMode ? '#404040' : '#e5e7eb', true: '#22c55e' }}
                                    thumbColor={value ? '#fff' : '#fff'}
                                />
                            )}
                        />
                    </View>

                    {/* Amenities */}
                    <View>
                        <Controller
                            control={control}
                            name="amenity_ids"
                            render={({ field: { onChange, value } }) => (
                                <AmenitySelector
                                    value={value || []}
                                    onValueChange={onChange}
                                />
                            )}
                        />
                    </View>
                </View>
            </ScrollView>
        </KeyboardAvoidingView>
    );
}

