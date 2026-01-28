import React from 'react';
import { View, TouchableOpacity, Linking, Platform, StyleSheet } from 'react-native';
import MapLibreGL from "@maplibre/maplibre-react-native";
import { Text } from '@/components/ui/text';
import { Navigation } from 'lucide-react-native';
import { useUniwind } from 'uniwind';

// Free OpenStreetMap style URL
const OSM_STYLE_URL = 'https://tiles.openfreemap.org/styles/liberty';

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

    const openInMaps = async () => {
        const label = encodeURIComponent(title);

        // Waze URL
        const wazeUrl = `waze://?ll=${latitude},${longitude}&navigate=yes`;

        // Try Waze first
        const wazeSupported = await Linking.canOpenURL(wazeUrl);
        if (wazeSupported) {
            Linking.openURL(wazeUrl);
            return;
        }

        // Fallback to system maps
        const url = Platform.select({
            ios: `maps:0,0?q=${label}@${latitude},${longitude}`,
            android: `geo:0,0?q=${latitude},${longitude}(${label})`,
        });

        if (url) {
            const supported = await Linking.canOpenURL(url);
            if (supported) {
                Linking.openURL(url);
            } else {
                // Fallback to Google Maps web URL
                Linking.openURL(
                    `https://www.google.com/maps/search/?api=1&query=${latitude},${longitude}`
                );
            }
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
                    <MapLibreGL.MapView
                        style={StyleSheet.absoluteFillObject}
                        mapStyle={OSM_STYLE_URL}
                        scrollEnabled={false}
                        zoomEnabled={false}
                        rotateEnabled={false}
                        pitchEnabled={false}
                    >
                        <MapLibreGL.Camera
                            centerCoordinate={[longitude, latitude]}
                            zoomLevel={15}
                        />
                        <MapLibreGL.MarkerView
                            coordinate={[longitude, latitude]}
                        >
                            <View style={styles.markerContainer}>
                                <View style={styles.marker} />
                            </View>
                        </MapLibreGL.MarkerView>
                    </MapLibreGL.MapView>

                    {/* Overlay for tap-to-open indicator */}
                    <View className="absolute bottom-3 right-3 bg-primary px-3 py-2 rounded-lg flex-row items-center gap-2 shadow-lg">
                        <Navigation size={14} color={isDarkMode ? "black" : "white"} />
                        <Text className="text-primary-foreground text-xs font-medium">
                            Open in Maps
                        </Text>
                    </View>
                </View>
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    markerContainer: {
        alignItems: 'center',
        justifyContent: 'center',
    },
    marker: {
        width: 20,
        height: 20,
        borderRadius: 10,
        backgroundColor: '#e11d48',
        borderWidth: 3,
        borderColor: '#fff',
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.3,
        shadowRadius: 3,
    },
});
