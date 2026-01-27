import * as React from 'react';
import { View, ScrollView, KeyboardAvoidingView, Platform } from 'react-native';
import { Controller, UseFormReturn } from 'react-hook-form';
import { Input } from '@/components/ui/input';
import { Text } from '@/components/ui/text';
import { PropertyTypeSelect, ListingTypeSelect } from '@/lib/feature/Essentials/components';
import type { PropertyFormData } from '@/lib/feature/Property/types/property';

interface BasicInfoStepProps {
    form: UseFormReturn<PropertyFormData>;
}

export function BasicInfoStep({ form }: BasicInfoStepProps) {
    const { control, formState: { errors } } = form;

    return (
        <KeyboardAvoidingView
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            className="flex-1"
        >
            <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
                <View className="gap-5">
                    {/* Title */}
                    <View className="gap-2">
                        <Text className="text-sm font-medium">Title *</Text>
                        <Controller
                            control={control}
                            name="title"
                            render={({ field: { onChange, onBlur, value } }) => (
                                <Input
                                    placeholder="Enter property title"
                                    onBlur={onBlur}
                                    onChangeText={onChange}
                                    value={value}
                                />
                            )}
                        />
                        {errors.title && (
                            <Text className="text-destructive text-sm">{errors.title.message}</Text>
                        )}
                    </View>

                    {/* Description */}
                    <View className="gap-2">
                        <Text className="text-sm font-medium">Description *</Text>
                        <Controller
                            control={control}
                            name="description"
                            render={({ field: { onChange, onBlur, value } }) => (
                                <Input
                                    placeholder="Enter property description"
                                    onBlur={onBlur}
                                    onChangeText={onChange}
                                    value={value}
                                    multiline
                                    numberOfLines={4}
                                    className="h-24 py-2"
                                    textAlignVertical="top"
                                />
                            )}
                        />
                        {errors.description && (
                            <Text className="text-destructive text-sm">{errors.description.message}</Text>
                        )}
                    </View>

                    {/* Property Type */}
                    <View>
                        <Controller
                            control={control}
                            name="property_type"
                            render={({ field: { onChange, value } }) => (
                                <PropertyTypeSelect
                                    value={value}
                                    onValueChange={onChange}
                                    required
                                    error={errors.property_type?.message}
                                />
                            )}
                        />
                    </View>

                    {/* Listing Type */}
                    <View>
                        <Controller
                            control={control}
                            name="listing_type"
                            render={({ field: { onChange, value } }) => (
                                <ListingTypeSelect
                                    value={value}
                                    onValueChange={onChange}
                                    required
                                    error={errors.listing_type?.message}
                                />
                            )}
                        />
                    </View>
                </View>
            </ScrollView>
        </KeyboardAvoidingView>
    );
}
