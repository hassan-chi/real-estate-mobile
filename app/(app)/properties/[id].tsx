import React, { useRef, useState } from 'react';
import { View, ScrollView, Dimensions, Image, TouchableOpacity, Platform, Pressable } from 'react-native';
import { useLocalSearchParams, useRouter, Stack } from 'expo-router';
import Carousel from 'react-native-reanimated-carousel';
import ImageViewing from "react-native-image-viewing";
import { Text } from '@/components/ui/text';
import { Button } from '@/components/ui/button';
import {
    ArrowLeft,
    MapPin,
    BedDouble,
    Bath,
    Ruler,
    Car,
    Phone,
    MessageSquare,
    DollarSign
} from 'lucide-react-native';
import { useUniwind } from 'uniwind';
import { cn } from '@/lib/utils';
import { SafeAreaView } from '@/components/ui/safe-area-view';
import useAuth from '@/lib/feature/User/store/useAuth';

// Mock Data for a single property
const PROPERTY = {
    id: '1',
    title: 'Modern Apartment in Karrada',
    price: '$1,200',
    period: 'monthly',
    location: 'Baghdad, Karrada, Street 62',
    description: 'A stunning modern apartment located in the heart of Karrada. This fully furnished unit features high-end finishes, a spacious balcony with city views, and access to building amenities including a gym and pool. Perfect for professionals or small families looking for convenience and luxury.',
    specs: {
        beds: 2,
        baths: 2,
        area: '120 m²',
        parking: 1,
        type: 'Apartment',
        status: 'For Rent'
    },
    images: [
        'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&auto=format&fit=crop&q=60',
        'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&auto=format&fit=crop&q=60',
        'https://images.unsplash.com/photo-1484154218962-a1c002085d2f?w=800&auto=format&fit=crop&q=60'
    ]
};

const { width: SCREEN_WIDTH } = Dimensions.get('window');

export default function PropertyDetailsScreen() {
    const { theme } = useUniwind();
    const router = useRouter(); // Move router here or ensure it's defined
    const { isAuthenticated } = useAuth();
    const isDarkMode = theme === 'dark';

    const [currentIndex, setCurrentIndex] = useState(0);
    const [isViewerVisible, setIsViewerVisible] = useState(false);

    // Prepare images for the viewer
    const viewerImages = PROPERTY.images.map(img => ({ uri: img }));

    return (
        <SafeAreaView className="flex-1 bg-background" edges={{ "top": "off" }}>
            <Stack.Screen options={{ headerShown: true, title: PROPERTY.title, headerBackTitle: 'Back' }} />

            <ScrollView contentContainerStyle={{ paddingBottom: 100 }} showsVerticalScrollIndicator={false}>
                {/* Image Carousel */}
                <View className="relative">
                    <Carousel
                        loop
                        width={SCREEN_WIDTH}
                        height={300}
                        autoPlay={false}
                        data={PROPERTY.images}
                        scrollAnimationDuration={1000}
                        onSnapToItem={(index) => setCurrentIndex(index)}
                        renderItem={({ item }) => (
                            <Pressable
                                className="flex-1"
                                onPress={() => setIsViewerVisible(true)}
                            >
                                <Image
                                    source={{ uri: item }}
                                    className="w-full h-full"
                                    resizeMode="cover"
                                />
                            </Pressable>
                        )}
                        style={{ width: SCREEN_WIDTH }}
                    />

                    {/* Pagination Indicator */}
                    <View className="absolute bottom-4 right-4 bg-black/60 px-3 py-1.5 rounded-full pointer-events-none">
                        <Text className="text-white text-xs font-medium">
                            {currentIndex + 1} / {PROPERTY.images.length}
                        </Text>
                    </View>
                </View>

                <View className="p-5 gap-6">
                    {/* Header Info */}
                    <View>
                        <View className="flex-row items-start justify-between mb-2">
                            <View className="bg-primary/10 px-3 py-1 rounded-md self-start mb-2">
                                <Text className="text-primary text-xs font-semibold uppercase">{PROPERTY.specs.type} • {PROPERTY.specs.status}</Text>
                            </View>
                            <View className="flex-row items-baseline gap-1">
                                <Text className="text-2xl font-bold text-primary">{PROPERTY.price}</Text>
                                <Text className="text-muted-foreground text-sm">/{PROPERTY.period}</Text>
                            </View>
                        </View>

                        <Text className="text-2xl font-bold mb-2 leading-tight">{PROPERTY.title}</Text>

                        <View className="flex-row items-center gap-1.5">
                            <MapPin size={16} color={isDarkMode ? "#fff" : "#000"} />
                            <Text className="text-muted-foreground">{PROPERTY.location}</Text>
                        </View>
                    </View>

                    {/* Specifications Grid */}
                    <View className="flex-row flex-wrap gap-3">
                        <SpecItem icon={BedDouble} label={`${PROPERTY.specs.beds} Beds`} />
                        <SpecItem icon={Bath} label={`${PROPERTY.specs.baths} Baths`} />
                        <SpecItem icon={Ruler} label={PROPERTY.specs.area} />
                        <SpecItem icon={Car} label={`${PROPERTY.specs.parking} Parking`} />
                    </View>

                    {/* Description */}
                    <View className="gap-2">
                        <Text className="text-lg font-semibold">Description</Text>
                        <Text className="text-muted-foreground leading-6">
                            {PROPERTY.description}
                        </Text>
                    </View>

                    {/* Map Placeholder */}
                    <View className="gap-2">
                        <Text className="text-lg font-semibold">Location</Text>
                        <View className="h-48 bg-muted rounded-xl overflow-hidden items-center justify-center relative">
                            <Image
                                source={{ uri: 'https://maps.googleapis.com/maps/api/staticmap?center=33.2988,44.4024&zoom=14&size=600x300&maptype=roadmap&key=YOUR_API_KEY_HERE' }} // Fallback or mock
                                className="w-full h-full opacity-50"
                            />
                            <View className="absolute bg-background/80 px-4 py-2 rounded-lg items-center">
                                <MapPin size={24} color={isDarkMode ? "#fff" : "#000"} />
                                <Text className="font-medium text-xs">View on Map</Text>
                            </View>
                        </View>
                    </View>
                </View>
            </ScrollView>

            {/* Action Bar */}
            <View
                className={cn(
                    "absolute bottom-0 left-0 right-0 p-4 border-t flex-row gap-3 pt-4 pb-8 bg-background",
                    isDarkMode ? "border-border" : "border-gray-100"
                )}
                style={{ paddingBottom: Platform.OS === 'ios' ? 34 : 16 }}
            >
                <Button
                    className="flex-1 bg-green-600"
                    variant="default"
                    onPress={() => {
                        if (!isAuthenticated) {
                            router.push('/auth/login');
                            return;
                        }
                        // Handle Call
                        console.log('Call');
                    }}
                >
                    <View className="flex-row items-center gap-2">
                        <Phone size={18} color="white" />
                        <Text className="text-white font-medium">Call</Text>
                    </View>
                </Button>
                <Button
                    className="flex-1 bg-secondary"
                    variant="secondary"
                    onPress={() => {
                        if (!isAuthenticated) {
                            router.push('/auth/login');
                            return;
                        }
                        // Handle Message
                        console.log('Message');
                    }}
                >
                    <View className="flex-row items-center gap-2">
                        <MessageSquare size={18} color={isDarkMode ? "#fff" : "#000"} />
                        <Text className="font-medium">Message</Text>
                    </View>
                </Button>
                <Button
                    className="flex-1"
                    onPress={() => {
                        if (!isAuthenticated) {
                            router.push('/auth/login');
                            return;
                        }
                        // Handle Buy
                        console.log('Buy');
                    }}
                >
                    <View className="flex-row items-center gap-2">
                        <DollarSign size={18} color={isDarkMode ? "#fff" : "#000"} />
                        <Text className="font-medium">Buy</Text>
                    </View>
                </Button>
            </View>

            {/* Image Viewer */}
            <ImageViewing
                images={viewerImages}
                imageIndex={currentIndex}
                visible={isViewerVisible}
                onRequestClose={() => setIsViewerVisible(false)}
            />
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
