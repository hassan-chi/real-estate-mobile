import React from 'react';
import { View, Image, Pressable, Linking } from 'react-native';
import { Text } from '@/components/ui/text';
import { Ad } from '@/lib/feature/Ads/types/ad';
import { MEDIA_URL } from '@/lib/core/config/constants';
import { useTheme } from '@react-navigation/native';
import { ExternalLink } from 'lucide-react-native';

interface SearchAdCardProps {
    ad: Ad;
}

/**
 * Ad card component for displaying ads inline in search results
 */
export function SearchAdCard({ ad }: SearchAdCardProps) {
    const { colors, dark } = useTheme();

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
            className="mb-4 rounded-2xl overflow-hidden border border-border"
        >
            <View className="relative">
                <Image
                    source={{ uri: MEDIA_URL + ad.image }}
                    className="w-full h-32"
                    resizeMode="cover"
                />
                <View className="absolute inset-0 bg-black/20" />

                {/* Sponsored Label */}
                <View className="absolute top-2 left-2 bg-black/60 px-2 py-1 rounded-md">
                    <Text className="text-white text-[10px] font-medium uppercase">Sponsored</Text>
                </View>

                {/* External Link Icon */}
                <View className="absolute top-2 right-2 bg-black/60 p-1.5 rounded-full">
                    <ExternalLink size={12} color="#fff" />
                </View>
            </View>

            <View className={`p-3 ${dark ? 'bg-card' : 'bg-white'}`}>
                <Text className="font-semibold text-base" numberOfLines={1}>
                    {ad.title}
                </Text>
            </View>
        </Pressable>
    );
}
