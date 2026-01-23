import * as React from 'react';
import { Dimensions, View, Image } from 'react-native';
import Carousel from 'react-native-reanimated-carousel';
import { Card } from '@/components/ui/card';
import { Text } from '@/components/ui/text';

export interface Ad {
    id: string;
    image: string;
    title: string;
    subtitle?: string;
}

interface AdsCarouselProps {
    data: Ad[];
}

export function AdsCarousel({ data }: AdsCarouselProps) {
    const width = Dimensions.get('window').width;
    const height = width * 0.5; // Aspect ratio 2:1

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
                    <View className="px-4 w-full h-full">
                        <Card className="flex-1 w-full h-full overflow-hidden rounded-2xl border-0 shadow-sm relative">
                            <Image
                                source={{ uri: item.image }}
                                className="w-full absolute inset-0"
                                resizeMode="cover"
                            />
                            <View className="absolute inset-0 bg-black/30" />
                            <View className="absolute bottom-4 left-4 right-4">
                                <Text className="text-white text-xl font-bold mb-1">{item.title}</Text>
                                {item.subtitle && (
                                    <Text className="text-white/90 text-sm">{item.subtitle}</Text>
                                )}
                            </View>
                        </Card>
                    </View>
                )}
            />
        </View>
    );
}
