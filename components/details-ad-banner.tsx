import React from 'react';
import { View, Image, Pressable, Linking } from 'react-native';
import { Text } from '@/components/ui/text';
import { Ad } from '@/lib/feature/Ads/types/ad';
import { MEDIA_URL } from '@/lib/core/config/constants';
import { useTheme } from '@react-navigation/native';
import { ExternalLink } from 'lucide-react-native';

interface DetailsAdBannerProps {
    ad: Ad;
}

/**
 * Ad banner component for displaying at the bottom of property details
 */
export function DetailsAdBanner({ ad }: DetailsAdBannerProps) {
    const { dark } = useTheme();

    const handlePress = () => {
        if (ad.link) {
            Linking.openURL(ad.link).catch((err) =>
                console.error('Failed to open ad link:', err)
            );
        }
    };

    return (
        <Pressable
            onPress={handlePress}
            className="rounded-2xl overflow-hidden border border-border"
        >
            <View className="relative">
                <Image
                    source={{ uri: MEDIA_URL + ad.image }}
                    className="w-full h-24"
                    resizeMode="cover"
                />
                <View className="absolute inset-0 bg-black/10" />

                {/* Sponsored Label */}
                <View className="absolute top-2 left-2 bg-black/60 px-2 py-1 rounded-md flex-row items-center gap-1">
                    <Text className="text-white text-[10px] font-medium uppercase">Sponsored</Text>
                    <ExternalLink size={10} color="#fff" />
                </View>

                {/* Title Overlay */}
                <View className="absolute bottom-0 left-0 right-0 bg-linear-to-t from-black/80 to-transparent p-3">
                    <Text className="text-white font-semibold" numberOfLines={1}>
                        {ad.title}
                    </Text>
                </View>
            </View>
        </Pressable>
    );
}
