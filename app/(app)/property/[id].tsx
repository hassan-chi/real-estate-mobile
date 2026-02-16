import React, { useState } from 'react';
import { View, ScrollView, Dimensions, Image, TouchableOpacity, Platform, Pressable, ActivityIndicator } from 'react-native';
import { useLocalSearchParams, Stack } from 'expo-router';
import Carousel from 'react-native-reanimated-carousel';
import ImageViewing from "react-native-image-viewing";
import { Text } from '@/components/ui/text';
import { Button } from '@/components/ui/button';
import {
    MapPin,
    BedDouble,
    Bath,
    Ruler,
    X,
    Home,
    MessageCircle
} from 'lucide-react-native';
import { useStartChat } from '@/lib/feature/Chat/hooks/use-start-chat';
import { router } from 'expo-router';
import { useUniwind } from 'uniwind';
import { cn } from '@/lib/utils';
import { SafeAreaView } from '@/components/ui/safe-area-view';
import { useGetProperty } from '@/lib/feature/Property/hooks/use-get-property';
import { MEDIA_URL } from '@/lib/core/config/constants';
import { LocationMapView } from '@/components/ui/location-map-view';
import { PropertyRequestSheet } from '@/lib/feature/Leads/components/property-request-sheet';
import { BottomSheetModal } from '@gorhom/bottom-sheet';
import { useRef } from 'react';
import useAuth from '@/lib/feature/User/store/useAuth';
import { Toast } from 'toastify-react-native';
import { useGetAds } from '@/lib/feature/Ads/hooks/use-get-ads';
import { DetailsAdBanner } from '@/components/details-ad-banner';
import { MortgageCalculator } from '@/components/tools/mortgage-calculator';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

export default function PropertyDetailsScreen() {
    const { isAuthenticated, user } = useAuth();
    const { id } = useLocalSearchParams<{ id: string }>();
    const { theme } = useUniwind();
    const isDarkMode = theme === 'dark';

    const { data: property, isLoading, isError, refetch } = useGetProperty(id);

    const [currentIndex, setCurrentIndex] = useState(0);
    const [isViewerVisible, setIsViewerVisible] = useState(false);
    const bottomSheetRef = useRef<BottomSheetModal>(null);
    const isOwner = property?.owner_id === user?.id;
    // Fetch details ads
    const { data: detailsAds } = useGetAds('details');
    const detailsAd = detailsAds?.[0];

    // Prepare images for the viewer
    const images = property?.images?.sort((a, b) => a.order - b.order) || [];
    const viewerImages = images.map(img => ({ uri: MEDIA_URL + img.url }));

    const formatPrice = (price: number) => {
        return new Intl.NumberFormat('en-US', {
            maximumFractionDigits: 0,
        }).format(price);
    };

    const { mutate: startChat, isPending: isStartingChat } = useStartChat();

    const handleChat = () => {
        if (!isAuthenticated) {
            Toast.error('Please login to message the agent');
            return;
        }
        if (property) {
            startChat(Number(property.id), {
                onSuccess: (room) => {
                    router.push(`/messages/${room.id}`);
                },
                onError: () => {
                    Toast.error('Failed to start chat');
                }
            });
        }
    };

    // Loading state
    if (isLoading) {
        return (
            <SafeAreaView className="flex-1 bg-background items-center justify-center">
                <Stack.Screen options={{ headerShown: true, title: 'Property Details', headerBackTitle: 'Back' }} />
                <ActivityIndicator size="large" color={isDarkMode ? '#fff' : '#000'} />
                <Text className="text-muted-foreground mt-4">Loading property...</Text>
            </SafeAreaView>
        );
    }

    // Error state
    if (isError || !property) {
        return (
            <SafeAreaView className="flex-1 bg-background items-center justify-center">
                <Stack.Screen options={{ headerShown: true, title: 'Property Details', headerBackTitle: 'Back' }} />
                <Text className="text-destructive text-lg">Failed to load property</Text>
                <TouchableOpacity
                    onPress={() => refetch()}
                    className="mt-4 bg-primary px-6 py-2 rounded-lg"
                >
                    <Text className="text-primary-foreground font-medium">Retry</Text>
                </TouchableOpacity>
            </SafeAreaView>
        );
    }

    return (
        <SafeAreaView className="flex-1 bg-background" edges={{ "top": "off" }}>
            <Stack.Screen options={{ headerShown: true, title: property.title, headerBackTitle: 'Back' }} />

            <ScrollView contentContainerStyle={{ paddingBottom: 100 }} showsVerticalScrollIndicator={false}>
                {/* Image Carousel */}
                <View className="relative">
                    {images.length > 0 ? (
                        <Carousel
                            loop
                            width={SCREEN_WIDTH}
                            height={300}
                            autoPlay={false}
                            data={images}
                            scrollAnimationDuration={1000}
                            onSnapToItem={(index) => setCurrentIndex(index)}
                            renderItem={({ item }) => (
                                <Pressable
                                    className="flex-1"
                                    onPress={() => setIsViewerVisible(true)}
                                >
                                    <Image
                                        source={{ uri: MEDIA_URL + item.url }}
                                        className="w-full h-full"
                                        resizeMode="cover"
                                    />
                                </Pressable>
                            )}
                            style={{ width: SCREEN_WIDTH }}
                        />
                    ) : (
                        <View className="w-full h-[300px] bg-muted items-center justify-center">
                            <Home size={48} color={isDarkMode ? '#525252' : '#9ca3af'} />
                            <Text className="text-muted-foreground mt-2">No images available</Text>
                        </View>
                    )}

                    {/* Pagination Indicator */}
                    {images.length > 1 && (
                        <View className="absolute bottom-4 right-4 bg-black/60 px-3 py-1.5 rounded-full pointer-events-none">
                            <Text className="text-white text-xs font-medium">
                                {currentIndex + 1} / {images.length}
                            </Text>
                        </View>
                    )}
                </View>

                <View className="p-5 gap-6">
                    {/* Header Info */}
                    <View>
                        <View className="flex-row items-start justify-between mb-2">
                            <View className="bg-primary/10 px-3 py-1 rounded-md self-start mb-2">
                                <Text className="text-primary text-xs font-semibold uppercase">
                                    {property.property_type} • For {property.listing_type}
                                </Text>
                            </View>
                            <View className="flex-row items-baseline gap-1">
                                <Text className="text-2xl font-bold text-primary">
                                    {property.currency.symbol}{formatPrice(property.price)}
                                </Text>
                                {property.listing_type === 'rent' && (
                                    <Text className="text-muted-foreground text-sm">/month</Text>
                                )}
                            </View>
                        </View>

                        <Text className="text-2xl font-bold mb-2 leading-tight">{property.title}</Text>

                        <View className="flex-row items-center gap-1.5">
                            <MapPin size={16} color={isDarkMode ? "#fff" : "#000"} />
                            <Text className="text-muted-foreground">
                                {property.province}, {property.city}
                            </Text>
                        </View>
                    </View>

                    {/* Specifications Grid */}
                    <View className="flex-row flex-wrap gap-3">
                        <SpecItem icon={BedDouble} label={`${property.bedrooms} Beds`} />
                        <SpecItem icon={Bath} label={`${property.bathrooms} Baths`} />
                        <SpecItem icon={Ruler} label={`${property.area} m²`} />
                    </View>

                    {/* Amenities */}
                    {property.amenities && property.amenities.length > 0 && (
                        <View className="gap-2">
                            <Text className="text-lg font-semibold">Amenities</Text>
                            <View className="flex-row flex-wrap gap-2">
                                {property.amenities.map((amenity) => (
                                    <View
                                        key={amenity.id}
                                        className="flex-row items-center gap-2 px-3 py-2 rounded-lg bg-muted/20 border border-border"
                                    >
                                        {amenity.icon && (
                                            <Image
                                                source={{ uri: MEDIA_URL + amenity.icon }}
                                                className="w-4 h-4"
                                                resizeMode="contain"
                                            />
                                        )}
                                        <Text className="text-sm">{amenity.name}</Text>
                                    </View>
                                ))}
                            </View>
                        </View>
                    )}

                    {/* Description */}
                    <View className="gap-2">
                        <Text className="text-lg font-semibold">Description</Text>
                        <Text className="text-muted-foreground leading-6">
                            {property.description}
                        </Text>
                    </View>

                    {/* Map Location */}
                    {property.latitude && property.longitude && (
                        <LocationMapView
                            latitude={property.latitude}
                            longitude={property.longitude}
                            title={property.title}
                            height={200}
                        />
                    )}

                    {/* Details Ad Banner */}
                    {detailsAd && (
                        <View className="mt-4">
                            <DetailsAdBanner ad={detailsAd} />
                        </View>
                    )}

                    {/* Mortgage Calculator */}
                    {property.listing_type === 'sale' && property.price > 0 && (
                        <View className="mt-4">
                            <MortgageCalculator
                                propertyPrice={property.price}
                                currency={property.currency.symbol}
                            />
                        </View>
                    )}
                </View>
            </ScrollView>

            {/* Action Bar */}
            {!isOwner && (
                <View
                    className={cn(
                        "absolute bottom-0 left-0 right-0 p-4 border-t flex-row gap-3 pt-4 pb-8 bg-background",
                        isDarkMode ? "border-border" : "border-gray-100"
                    )}
                    style={{ paddingBottom: Platform.OS === 'ios' ? 34 : 16 }}
                >
                    <Button
                        className="flex-1 bg-muted"
                        variant="outline"
                        onPress={handleChat}
                        disabled={isStartingChat}
                    >
                        {isStartingChat ? (
                            <ActivityIndicator size="small" color={isDarkMode ? '#fff' : '#000'} />
                        ) : (
                            <View className="flex-row items-center gap-2">
                                <MessageCircle size={20} color={isDarkMode ? '#fff' : '#000'} />
                                <Text className="font-bold">Message</Text>
                            </View>
                        )}
                    </Button>
                    <Button
                        className="flex-1"
                        size="lg"
                        onPress={() => {
                            if (!isAuthenticated) {
                                Toast.error('Please login to contact the agent');
                                return;
                            }
                            else {
                                // @ts-ignore
                                bottomSheetRef.current?.present();
                            }
                        }}
                    >
                        <Text className="font-bold">Request Info</Text>
                    </Button>
                </View>
            )}
            <PropertyRequestSheet
                ref={bottomSheetRef}
                propertyId={Number(property.id)}
                listingType={property.listing_type}
                propertyTitle={property.title}
            />


            {/* Image Viewer */}
            {images.length > 0 && (
                Platform.OS === "android" ? (
                    <ImageViewing
                        images={viewerImages}
                        imageIndex={currentIndex}
                        visible={isViewerVisible}
                        onRequestClose={() => setIsViewerVisible(false)}
                        HeaderComponent={() => (
                            <View className={`${Platform.OS === 'android' && 'mt-10 mx-5  self-start'}`}>
                                <TouchableOpacity
                                    onPress={() => setIsViewerVisible(false)}
                                    className="bg-black/50 p-2 rounded-full"
                                >
                                    <X color="white" size={24} />
                                </TouchableOpacity>
                            </View>
                        )}
                    />
                ) : (
                    <ImageViewing
                        images={viewerImages}
                        imageIndex={currentIndex}
                        visible={isViewerVisible}
                        onRequestClose={() => setIsViewerVisible(false)}
                    />
                )
            )}

        </SafeAreaView>
    );
}

function SpecItem({ icon: Icon, label }: { icon: any, label: string }) {
    const { theme } = useUniwind();
    const isDarkMode = theme === 'dark';

    return (
        <View className={cn(
            "flex-row items-center gap-2 px-3 py-2 rounded-lg border",
            isDarkMode ? "bg-muted/10 border-border" : "bg-muted/10 border-border"
        )}>
            <Icon size={16} color={isDarkMode ? "#fff" : "#000"} />
            <Text className="text-sm font-medium">{label}</Text>
        </View>
    )
}
