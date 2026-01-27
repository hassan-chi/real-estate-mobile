import React from 'react';
import { View, TouchableOpacity, Linking, Platform, StyleSheet } from 'react-native';
import MapView, { Marker, Region } from 'react-native-maps';
import { Text } from '@/components/ui/text';
import { Navigation } from 'lucide-react-native';
import { useUniwind } from 'uniwind';

interface LocationMapViewProps {
    latitude: number;
    longitude: number;
    title?: string;
    height?: number;
}

export function LocationMapView({
    latitude,
    longitude,
    title = 'Property Location',
    height = 200,
}: LocationMapViewProps) {
    const { theme } = useUniwind();
    const isDarkMode = theme === 'dark';

    const region: Region = {
        latitude,
        longitude,
        latitudeDelta: 0.01,
        longitudeDelta: 0.01,
    };

    const openInMaps = () => {
        const label = encodeURIComponent(title);
        const url = Platform.select({
            ios: `maps:0,0?q=${label}@${latitude},${longitude}`,
            android: `geo:0,0?q=${latitude},${longitude}(${label})`,
        });

        if (url) {
            Linking.canOpenURL(url).then((supported) => {
                if (supported) {
                    Linking.openURL(url);
                } else {
                    // Fallback to Google Maps web URL
                    Linking.openURL(
                        `https://www.google.com/maps/search/?api=1&query=${latitude},${longitude}`
                    );
                }
            });
        }
    };

    // Don't render if coordinates are invalid
    if (!latitude || !longitude || (latitude === 0 && longitude === 0)) {
        return null;
    }

    return (
        <View className="gap-2">
            <Text className="text-lg font-semibold">Location</Text>
            <TouchableOpacity
                onPress={openInMaps}
                activeOpacity={0.9}
                className="rounded-xl overflow-hidden border border-border"
            >
                <View style={{ height }}>
                    <MapView
                        style={StyleSheet.absoluteFillObject}
                        initialRegion={region}
                        scrollEnabled={false}
                        zoomEnabled={false}
                        rotateEnabled={false}
                        pitchEnabled={false}
                        pointerEvents="none"
                    >
                        <Marker
                            coordinate={{ latitude, longitude }}
                            title={title}
                        />
                    </MapView>

                    {/* Overlay for tap-to-open indicator */}
                    <View className="absolute bottom-3 right-3 bg-primary px-3 py-2 rounded-lg flex-row items-center gap-2 shadow-lg">
                        <Navigation size={14} color="white" />
                        <Text className="text-primary-foreground text-xs font-medium">
                            Open in Maps
                        </Text>
                    </View>
                </View>
            </TouchableOpacity>
        </View>
    );
}
