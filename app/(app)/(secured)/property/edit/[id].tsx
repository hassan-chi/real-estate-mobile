import React, { useState, useEffect } from 'react';
import { View, ScrollView, TouchableOpacity, TextInput, ActivityIndicator, Image, Switch } from 'react-native';
import { useLocalSearchParams, useRouter, Stack } from 'expo-router';
import { Text } from '@/components/ui/text';
import { Button } from '@/components/ui/button';
import { SafeAreaView } from '@/components/ui/safe-area-view';
import { useUniwind } from 'uniwind';
import { cn } from '@/lib/utils';
import { X, MapPin, FileText, ImageIcon } from 'lucide-react-native';

import { useGetProperty } from '@/lib/feature/Property/hooks/use-get-property';
import { useUpdateProperty } from '@/lib/feature/Property/hooks/use-update-property';
import { useAmenities } from '@/lib/feature/Essentials/hooks/use-amenity';
import { PropertyTypeSelect, ListingTypeSelect, CurrencySelect, ProvinceSelect, CitySelect, AmenitySelector } from '@/lib/feature/Essentials/components';
import { PropertyImagesTab } from '@/lib/feature/Property/components/property-images-tab';
import { MEDIA_URL } from '@/lib/core/config/constants';
import type { UpdatePropertyPayload } from '@/lib/feature/Property/types/property';
import LocationPicker from '@/lib/shared/componenets/map';
import { Toast } from 'toastify-react-native';

type Tab = 'details' | 'images';

export default function EditPropertyScreen() {
    const { id } = useLocalSearchParams<{ id: string }>();
    const router = useRouter();
    const { theme } = useUniwind();
    const isDarkMode = theme === 'dark';

    const { data: property, isLoading: isLoadingProperty, refetch } = useGetProperty(id);
    const { data: allAmenities } = useAmenities();
    const updateProperty = useUpdateProperty();

    const [activeTab, setActiveTab] = useState<Tab>('details');
    const [showLocationPicker, setShowLocationPicker] = useState(false);

    // Form state
    const [formData, setFormData] = useState<Partial<UpdatePropertyPayload>>({});
    const [selectedAmenities, setSelectedAmenities] = useState<number[]>([]);

    // Initialize form with property data
    useEffect(() => {
        if (property) {
            setFormData({
                title: property.title,
                description: property.description,
                property_type: property.property_type,
                listing_type: property.listing_type,
                price: property.price,
                currency_id: property.currency.id,
                province_id: property.province_id,
                city_id: property.city_id,
                longitude: property.longitude,
                latitude: property.latitude,
                bedrooms: property.bedrooms,
                bathrooms: property.bathrooms,
                area: property.area,
                restrooms: property.restrooms,
                balconies: property.balconies,
                furnished: property.furnished,
            });
            setSelectedAmenities(property.amenities?.map(a => a.id) || []);
        }
    }, [property]);

    const updateFormField = <K extends keyof UpdatePropertyPayload>(
        key: K,
        value: UpdatePropertyPayload[K]
    ) => {
        setFormData(prev => ({ ...prev, [key]: value }));
    };

    const removeAmenity = (amenityId: number) => {
        setSelectedAmenities(prev => prev.filter(id => id !== amenityId));
    };

    const handleLocationConfirm = (location: { latitude: number; longitude: number }) => {
        setFormData(prev => ({
            ...prev,
            latitude: location.latitude,
            longitude: location.longitude,
        }));
        setShowLocationPicker(false);
    };

    const handleSubmit = () => {
        if (!formData.title || !formData.description || !formData.property_type ||
            !formData.listing_type || !formData.price || !formData.province_id ||
            !formData.city_id) {
            Toast.error('Please fill in all required fields');
            return;
        }

        const payload: UpdatePropertyPayload = {
            title: formData.title!,
            description: formData.description!,
            property_type: formData.property_type!,
            listing_type: formData.listing_type!,
            price: formData.price!,
            currency_id: formData.currency_id || 1,
            province_id: formData.province_id!,
            city_id: formData.city_id!,
            longitude: formData.longitude || 0,
            latitude: formData.latitude || 0,
            bedrooms: formData.bedrooms || 0,
            bathrooms: formData.bathrooms || 0,
            area: formData.area || 0,
            restrooms: formData.restrooms || 0,
            balconies: formData.balconies || 0,
            furnished: formData.furnished || false,
            amenity_ids: selectedAmenities,
        };

        updateProperty.mutate(
            { id: Number(id), data: payload },
            {
                onSuccess: () => {
                    Toast.success('Property updated successfully');
                    router.back();
                },
                onError: () => {
                    Toast.error('Failed to update property');
                },
            }
        );
    };

    if (isLoadingProperty) {
        return (
            <SafeAreaView className="flex-1 bg-background items-center justify-center">
                <Stack.Screen options={{ headerShown: true, title: 'Edit Property', headerBackTitle: 'Back' }} />
                <ActivityIndicator size="large" color={isDarkMode ? '#fff' : '#000'} />
                <Text className="text-muted-foreground mt-4">Loading property...</Text>
            </SafeAreaView>
        );
    }

    if (showLocationPicker) {
        return (
            <SafeAreaView className="flex-1 bg-background" edges={{ top: 'off' }}>
                <Stack.Screen options={{ headerShown: true, title: 'Select Location', headerBackTitle: 'Back' }} />
                <LocationPicker
                    onConfirm={handleLocationConfirm}
                    onPrev={() => setShowLocationPicker(false)}
                />
            </SafeAreaView>
        );
    }

    return (
        <SafeAreaView className="flex-1 bg-background" edges={{ top: 'off' }}>
            <Stack.Screen options={{ headerShown: true, title: 'Edit Property', headerBackTitle: 'Back' }} />

            {/* Tab Bar */}
            <View className="flex-row border-b border-border">
                <TouchableOpacity
                    onPress={() => setActiveTab('details')}
                    className={cn(
                        "flex-1 flex-row items-center justify-center gap-2 py-3",
                        activeTab === 'details' && "border-b-2 border-primary"
                    )}
                >
                    <FileText
                        size={18}
                        color={activeTab === 'details'
                            ? (isDarkMode ? '#60a5fa' : '#2563eb')
                            : (isDarkMode ? '#525252' : '#9ca3af')}
                    />
                    <Text className={cn(
                        "font-medium",
                        activeTab === 'details' ? "text-primary" : "text-muted-foreground"
                    )}>
                        Details
                    </Text>
                </TouchableOpacity>

                <TouchableOpacity
                    onPress={() => setActiveTab('images')}
                    className={cn(
                        "flex-1 flex-row items-center justify-center gap-2 py-3",
                        activeTab === 'images' && "border-b-2 border-primary"
                    )}
                >
                    <ImageIcon
                        size={18}
                        color={activeTab === 'images'
                            ? (isDarkMode ? '#60a5fa' : '#2563eb')
                            : (isDarkMode ? '#525252' : '#9ca3af')}
                    />
                    <Text className={cn(
                        "font-medium",
                        activeTab === 'images' ? "text-primary" : "text-muted-foreground"
                    )}>
                        Images ({property?.images?.length || 0})
                    </Text>
                </TouchableOpacity>
            </View>

            {/* Tab Content */}
            {activeTab === 'details' ? (
                <>
                    <ScrollView
                        className="flex-1"
                        contentContainerStyle={{ padding: 16, paddingBottom: 100 }}
                        showsVerticalScrollIndicator={false}
                    >
                        {/* Basic Info */}
                        <View className="gap-4 mb-6">
                            <Text className="text-lg font-bold">Basic Information</Text>

                            <View className="gap-2">
                                <Text className="text-sm font-medium text-foreground">Title *</Text>
                                <TextInput
                                    value={formData.title}
                                    onChangeText={(val) => updateFormField('title', val)}
                                    placeholder="Enter property title"
                                    placeholderTextColor={isDarkMode ? '#525252' : '#9ca3af'}
                                    className={cn(
                                        "border rounded-xl px-4 py-3 text-foreground",
                                        isDarkMode ? "border-border bg-muted/10" : "border-input bg-background"
                                    )}
                                />
                            </View>

                            <View className="gap-2">
                                <Text className="text-sm font-medium text-foreground">Description *</Text>
                                <TextInput
                                    value={formData.description}
                                    onChangeText={(val) => updateFormField('description', val)}
                                    placeholder="Enter property description"
                                    placeholderTextColor={isDarkMode ? '#525252' : '#9ca3af'}
                                    multiline
                                    numberOfLines={4}
                                    textAlignVertical="top"
                                    className={cn(
                                        "border rounded-xl px-4 py-3 text-foreground min-h-[100px]",
                                        isDarkMode ? "border-border bg-muted/10" : "border-input bg-background"
                                    )}
                                />
                            </View>

                            <PropertyTypeSelect
                                value={formData.property_type}
                                onValueChange={(val) => updateFormField('property_type', val)}
                                required
                            />

                            <ListingTypeSelect
                                value={formData.listing_type}
                                onValueChange={(val) => updateFormField('listing_type', val)}
                                required
                            />
                        </View>

                        {/* Pricing */}
                        <View className="gap-4 mb-6">
                            <Text className="text-lg font-bold">Pricing</Text>

                            <View className="gap-2">
                                <Text className="text-sm font-medium text-foreground">Price *</Text>
                                <TextInput
                                    value={formData.price?.toString()}
                                    onChangeText={(val) => updateFormField('price', Number(val) || 0)}
                                    placeholder="Enter price"
                                    placeholderTextColor={isDarkMode ? '#525252' : '#9ca3af'}
                                    keyboardType="numeric"
                                    className={cn(
                                        "border rounded-xl px-4 py-3 text-foreground",
                                        isDarkMode ? "border-border bg-muted/10" : "border-input bg-background"
                                    )}
                                />
                            </View>

                            <CurrencySelect
                                value={formData.currency_id}
                                onValueChange={(val) => updateFormField('currency_id', val)}
                            />
                        </View>

                        {/* Location */}
                        <View className="gap-4 mb-6">
                            <Text className="text-lg font-bold">Location</Text>

                            <ProvinceSelect
                                value={formData.province_id}
                                onValueChange={(val) => {
                                    updateFormField('province_id', val);
                                    updateFormField('city_id', 0); // Reset city
                                }}
                                showRequired
                            />

                            <CitySelect
                                value={formData.city_id}
                                onValueChange={(val) => updateFormField('city_id', val)}
                                regionId={formData.province_id}
                                disabled={!formData.province_id}
                                showRequired
                            />

                            {/* Map Location */}
                            <View className="gap-2">
                                <Text className="text-sm font-medium text-foreground">Map Location</Text>
                                <TouchableOpacity
                                    onPress={() => setShowLocationPicker(true)}
                                    className={cn(
                                        "border rounded-xl px-4 py-3 flex-row items-center justify-between",
                                        isDarkMode ? "border-border bg-muted/10" : "border-input bg-background"
                                    )}
                                >
                                    <View className="flex-row items-center gap-2">
                                        <MapPin size={18} color={isDarkMode ? '#9ca3af' : '#6b7280'} />
                                        <Text className="text-muted-foreground">
                                            {formData.latitude && formData.longitude
                                                ? `${formData.latitude.toFixed(4)}, ${formData.longitude.toFixed(4)}`
                                                : 'Select location on map'}
                                        </Text>
                                    </View>
                                    <Text className="text-primary font-medium">Change</Text>
                                </TouchableOpacity>
                            </View>
                        </View>

                        {/* Details */}
                        <View className="gap-4 mb-6">
                            <Text className="text-lg font-bold">Details</Text>

                            <View className="flex-row gap-3">
                                <View className="flex-1 gap-2">
                                    <Text className="text-sm font-medium text-foreground">Bedrooms</Text>
                                    <TextInput
                                        value={formData.bedrooms?.toString()}
                                        onChangeText={(val) => updateFormField('bedrooms', Number(val) || 0)}
                                        placeholder="0"
                                        placeholderTextColor={isDarkMode ? '#525252' : '#9ca3af'}
                                        keyboardType="numeric"
                                        className={cn(
                                            "border rounded-xl px-4 py-3 text-foreground",
                                            isDarkMode ? "border-border bg-muted/10" : "border-input bg-background"
                                        )}
                                    />
                                </View>

                                <View className="flex-1 gap-2">
                                    <Text className="text-sm font-medium text-foreground">Bathrooms</Text>
                                    <TextInput
                                        value={formData.bathrooms?.toString()}
                                        onChangeText={(val) => updateFormField('bathrooms', Number(val) || 0)}
                                        placeholder="0"
                                        placeholderTextColor={isDarkMode ? '#525252' : '#9ca3af'}
                                        keyboardType="numeric"
                                        className={cn(
                                            "border rounded-xl px-4 py-3 text-foreground",
                                            isDarkMode ? "border-border bg-muted/10" : "border-input bg-background"
                                        )}
                                    />
                                </View>
                            </View>

                            <View className="gap-2">
                                <Text className="text-sm font-medium text-foreground">Area (m²)</Text>
                                <TextInput
                                    value={formData.area?.toString()}
                                    onChangeText={(val) => updateFormField('area', Number(val) || 0)}
                                    placeholder="0"
                                    placeholderTextColor={isDarkMode ? '#525252' : '#9ca3af'}
                                    keyboardType="numeric"
                                    className={cn(
                                        "border rounded-xl px-4 py-3 text-foreground",
                                        isDarkMode ? "border-border bg-muted/10" : "border-input bg-background"
                                    )}
                                />
                            </View>
                            <View className="gap-2">
                                <Text className="text-sm font-medium text-foreground">Restrooms</Text>
                                <TextInput
                                    value={formData.restrooms?.toString()}
                                    onChangeText={(val) => updateFormField('restrooms', Number(val) || 0)}
                                    placeholder="0"
                                    placeholderTextColor={isDarkMode ? '#525252' : '#9ca3af'}
                                    keyboardType="numeric"
                                    className={cn(
                                        "border rounded-xl px-4 py-3 text-foreground",
                                        isDarkMode ? "border-border bg-muted/10" : "border-input bg-background"
                                    )}
                                />
                            </View>
                            <View className="gap-2">
                                <Text className="text-sm font-medium text-foreground">Balconies</Text>
                                <TextInput
                                    value={formData.balconies?.toString()}
                                    onChangeText={(val) => updateFormField('balconies', Number(val) || 0)}
                                    placeholder="0"
                                    placeholderTextColor={isDarkMode ? '#525252' : '#9ca3af'}
                                    keyboardType="numeric"
                                    className={cn(
                                        "border rounded-xl px-4 py-3 text-foreground",
                                        isDarkMode ? "border-border bg-muted/10" : "border-input bg-background"
                                    )}
                                />
                            </View>
                            <View className="gap-2 flex-row items-center justify-between">
                                <Text className="text-sm font-medium text-foreground">Furnished</Text>
                                <Switch
                                    value={formData.furnished}
                                    onValueChange={(val) => updateFormField('furnished', val)}
                                    className={cn(
                                        "px-4 py-3 text-foreground",
                                        isDarkMode ? "bg-muted/10" : "bg-background"
                                    )}
                                />
                            </View>
                        </View>

                        {/* Amenities */}
                        <View className="gap-4 mb-6">
                            <Text className="text-lg font-bold">Amenities</Text>

                            {/* Current Amenities with delete buttons */}
                            {selectedAmenities.length > 0 && (
                                <View className="gap-2">
                                    <Text className="text-sm text-muted-foreground">Current Amenities</Text>
                                    <View className="flex-row flex-wrap gap-2">
                                        {selectedAmenities.map((amenityId) => {
                                            const amenity = allAmenities?.find(a => a.id === amenityId) ||
                                                property?.amenities?.find(a => a.id === amenityId);
                                            return (
                                                <View
                                                    key={amenityId}
                                                    className={cn(
                                                        "flex-row items-center gap-2 px-3 py-2 rounded-full border",
                                                        isDarkMode ? "bg-primary/20 border-primary/30" : "bg-primary/10 border-primary/20"
                                                    )}
                                                >
                                                    {amenity?.icon && (
                                                        <Image
                                                            source={{ uri: MEDIA_URL + amenity.icon }}
                                                            className="w-4 h-4"
                                                            resizeMode="contain"
                                                        />
                                                    )}
                                                    <Text className="text-sm text-foreground">{amenity?.name || `Amenity ${amenityId}`}</Text>
                                                    <TouchableOpacity
                                                        onPress={() => removeAmenity(amenityId)}
                                                        className="ml-1"
                                                    >
                                                        <X size={14} color="#ef4444" />
                                                    </TouchableOpacity>
                                                </View>
                                            );
                                        })}
                                    </View>
                                </View>
                            )}

                            {/* Add more amenities */}
                            <AmenitySelector
                                value={selectedAmenities}
                                onValueChange={setSelectedAmenities}
                                label="Add Amenities"
                                placeholder="Select amenities to add"
                            />
                        </View>
                    </ScrollView>

                    {/* Submit Button */}
                    <View className="absolute bottom-0 left-0 right-0 p-4 bg-background border-t border-border">
                        <Button
                            onPress={handleSubmit}
                            disabled={updateProperty.isPending}
                            className="w-full"
                        >
                            <Text className="text-primary-foreground font-semibold text-base">
                                {updateProperty.isPending ? 'Updating...' : 'Update Property'}
                            </Text>
                        </Button>
                    </View>
                </>
            ) : (
                <PropertyImagesTab
                    propertyId={Number(id)}
                    images={property?.images || []}
                    onImagesChange={() => refetch()}
                />
            )}
        </SafeAreaView>
    );
}
