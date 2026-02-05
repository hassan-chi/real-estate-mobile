import * as React from 'react';
import { Dimensions, View, Image, Pressable, Linking } from 'react-native';
import Carousel from 'react-native-reanimated-carousel';
import { Card } from '@/components/ui/card';
import { Text } from '@/components/ui/text';
import { Ad } from '@/lib/feature/Ads/types/ad';
import { MEDIA_URL } from '@/lib/core/config/constants';

interface AdsCarouselProps {
    data: Ad[];
}

export function AdsCarousel({ data }: AdsCarouselProps) {
    const width = Dimensions.get('window').width;
    const height = width * 0.5; // Aspect ratio 2:1

    const handleAdPress = (ad: Ad) => {
        if (ad.link) {
            Linking.openURL(ad.link).catch((err) =>
                console.error('Failed to open ad link:', err)
            );
        }
    };

    if (!data || data.length === 0) {
        return null;
    }

    return (
        <View style={{ height }}>
            <Carousel
                loop
                width={width}
                height={height}
                autoPlay={true}
                data={data}
                scrollAnimationDuration={1000}
                renderItem={({ item }) => (
                    <Pressable
                        className="px-4 w-full h-full"
                        onPress={() => handleAdPress(item)}
                    >
                        <Card className="flex-1 w-full h-full overflow-hidden rounded-2xl border-0 shadow-sm relative">
                            <Image
                                source={{ uri: MEDIA_URL + item.image }}
                                className="w-full absolute inset-0"
                                resizeMode="cover"
                            />
                            <View className="absolute inset-0 bg-black/30" />
                            <View className="absolute bottom-4 left-4 right-4">
                                <Text className="text-white text-xl font-bold mb-1">{item.title}</Text>
                            </View>
                        </Card>
                    </Pressable>
                )}
            />
        </View>
    );
}
