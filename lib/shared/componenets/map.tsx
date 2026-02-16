import { useEffect, useRef, useState, useCallback } from "react";
import { View, Text, StyleSheet, TouchableOpacity, ActivityIndicator, TextInput, FlatList, Keyboard } from "react-native";
import MapLibreGL from "@maplibre/maplibre-react-native";
import * as Location from "expo-location";
import { Ionicons } from "@expo/vector-icons";
import { Search, X } from "lucide-react-native";

// Free OpenStreetMap style URL
const OSM_STYLE_URL = 'https://tiles.openfreemap.org/styles/liberty';
// Photon geocoding API (free, no API key needed)
const PHOTON_API = 'https://photon.komoot.io/api';


interface SearchResult {
    properties: {
        name?: string;
        street?: string;
        city?: string;
        state?: string;
        country?: string;
        osm_id: number;
    };
    geometry: {
        coordinates: [number, number];
    };
}

export default function LocationPicker({
    onConfirm,
    onPrev,
    isLoading = false,
}: {
    onConfirm: (location: { latitude: number; longitude: number }) => void;
    onPrev: () => void;
    isLoading?: boolean;
}) {
    const cameraRef = useRef<MapLibreGL.Camera>(null);
    const [center, setCenter] = useState<[number, number]>([46.6753, 24.7136]); // [longitude, latitude] - Riyadh
    const [searchQuery, setSearchQuery] = useState('');
    const [searchResults, setSearchResults] = useState<SearchResult[]>([]);
    const [isSearching, setIsSearching] = useState(false);
    const [showResults, setShowResults] = useState(false);
    const searchTimeout = useRef<number | null>(null);

    useEffect(() => {
        (async () => {
            const { status } = await Location.requestForegroundPermissionsAsync();
            if (status !== "granted") return;

            const location = await Location.getCurrentPositionAsync({});
            const newCenter: [number, number] = [location.coords.longitude, location.coords.latitude];
            setCenter(newCenter);
            cameraRef.current?.setCamera({
                centerCoordinate: newCenter,
                zoomLevel: 15,
                animationDuration: 800,
            });
        })();
    }, []);

    const handleRegionChange = (feature: GeoJSON.Feature<GeoJSON.Point>) => {
        if (feature.geometry?.coordinates) {
            const coords = feature.geometry.coordinates as [number, number];
            setCenter(coords);
        }
    };

    // Debounced search function
    const searchLocation = useCallback(async (query: string) => {
        if (query.length < 3) {
            setSearchResults([]);
            setShowResults(false);
            return;
        }

        setIsSearching(true);
        try {
            const response = await fetch(
                `${PHOTON_API}?q=${encodeURIComponent(query)}&limit=5`
            );
            const data = await response.json();
            setSearchResults(data.features || []);
            setShowResults(true);
        } catch (error) {
            console.error('Search error:', error);
            setSearchResults([]);
        } finally {
            setIsSearching(false);
        }
    }, []);

    // Handle search input change with debounce
    const handleSearchChange = (text: string) => {
        setSearchQuery(text);

        if (searchTimeout.current) {
            clearTimeout(searchTimeout.current);
        }

        searchTimeout.current = setTimeout(() => {
            searchLocation(text);
        }, 300);
    };

    // Handle selecting a search result
    const handleSelectResult = (result: SearchResult) => {
        const [lng, lat] = result.geometry.coordinates;
        const newCenter: [number, number] = [lng, lat];
        setCenter(newCenter);

        cameraRef.current?.setCamera({
            centerCoordinate: newCenter,
            zoomLevel: 16,
            animationDuration: 800,
        });

        setShowResults(false);
        setSearchQuery(getDisplayName(result));
        Keyboard.dismiss();
    };

    // Format display name from result
    const getDisplayName = (result: SearchResult): string => {
        const { name, street, city, state, country } = result.properties;
        const parts = [name, street, city, state, country].filter(Boolean);
        return parts.join(', ');
    };

    const clearSearch = () => {
        setSearchQuery('');
        setSearchResults([]);
        setShowResults(false);
    };

    return (
        <View style={styles.container}>
            {/* Map Layer */}
            <View style={StyleSheet.absoluteFillObject} pointerEvents="box-none">
                <MapLibreGL.MapView
                    style={StyleSheet.absoluteFillObject}
                    mapStyle={OSM_STYLE_URL}
                    onRegionDidChange={handleRegionChange}
                >
                    <MapLibreGL.Camera
                        ref={cameraRef}
                        defaultSettings={{
                            centerCoordinate: [46.6753, 24.7136],
                            zoomLevel: 15
                        }}
                    />
                </MapLibreGL.MapView>
            </View>

            {/* Search Bar */}
            <View style={styles.searchContainer}>
                <View style={styles.searchInputContainer}>
                    <Search size={20} color="#6b7280" style={styles.searchIcon} />
                    <TextInput
                        style={styles.searchInput}
                        placeholder="Search location..."
                        placeholderTextColor="#9ca3af"
                        value={searchQuery}
                        onChangeText={handleSearchChange}
                        onFocus={() => searchResults.length > 0 && setShowResults(true)}
                    />
                    {isSearching && (
                        <ActivityIndicator size="small" color="#6b7280" style={styles.searchSpinner} />
                    )}
                    {searchQuery.length > 0 && !isSearching && (
                        <TouchableOpacity onPress={clearSearch} style={styles.clearButton}>
                            <X size={18} color="#6b7280" />
                        </TouchableOpacity>
                    )}
                </View>

                {/* Search Results Dropdown */}
                {showResults && searchResults.length > 0 && (
                    <View style={styles.resultsContainer}>
                        <FlatList
                            data={searchResults}
                            keyExtractor={(item) => String(item.properties.osm_id)}
                            keyboardShouldPersistTaps="handled"
                            renderItem={({ item }) => (
                                <TouchableOpacity
                                    style={styles.resultItem}
                                    onPress={() => handleSelectResult(item)}
                                >
                                    <Ionicons name="location-outline" size={18} color="#6b7280" />
                                    <Text style={styles.resultText} numberOfLines={2}>
                                        {getDisplayName(item)}
                                    </Text>
                                </TouchableOpacity>
                            )}
                        />
                    </View>
                )}
            </View>

            {/* Center Pin */}
            <View style={styles.pinContainer}>
                <Ionicons name="location-sharp" size={40} color="#e11d48" />
            </View>

            {/* Buttons */}
            <View style={styles.footer}>
                <TouchableOpacity
                    style={[styles.button, isLoading && styles.buttonDisabled]}
                    disabled={isLoading}
                    onPress={() =>
                        onConfirm({
                            latitude: center[1],
                            longitude: center[0],
                        })
                    }
                >
                    {isLoading ? (
                        <ActivityIndicator size="small" color="#fff" />
                    ) : (
                        <Text style={styles.buttonText}>Confirm Location</Text>
                    )}
                </TouchableOpacity>

                <TouchableOpacity
                    onPress={onPrev}
                    disabled={isLoading}
                    className={`bg-gray-200 p-4 rounded-2xl ${isLoading ? 'opacity-50' : ''}`}
                >
                    {isLoading ? (
                        <ActivityIndicator size="small" color="#1f2937" />
                    ) : (
                        <Text className="text-lg text-gray-800 font-ping-bold self-center">
                            Previous
                        </Text>
                    )}
                </TouchableOpacity>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    searchContainer: {
        position: 'absolute',
        top: 12,
        left: 12,
        right: 12,
        zIndex: 9999,
        elevation: 100,
    },
    searchInputContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#fff',
        borderRadius: 12,
        paddingHorizontal: 12,
        height: 48,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.15,
        shadowRadius: 4,
        elevation: 4,
    },
    searchIcon: {
        marginRight: 8,
    },
    searchInput: {
        flex: 1,
        fontSize: 16,
        color: '#1f2937',
    },
    searchSpinner: {
        marginLeft: 8,
    },
    clearButton: {
        padding: 4,
        marginLeft: 4,
    },
    resultsContainer: {
        backgroundColor: '#fff',
        borderRadius: 12,
        marginTop: 8,
        maxHeight: 200,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.15,
        shadowRadius: 4,
        elevation: 4,
    },
    resultItem: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 12,
        gap: 10,
        borderBottomWidth: 1,
        borderBottomColor: '#f3f4f6',
    },
    resultText: {
        flex: 1,
        fontSize: 14,
        color: '#374151',
    },
    pinContainer: {
        position: "absolute",
        top: "50%",
        left: "50%",
        marginLeft: -20,
        marginTop: -40,
    },
    footer: {
        position: "absolute",
        bottom: 30,
        left: 20,
        right: 20,
        flexDirection: "column",
        gap: 12,
    },
    button: {
        backgroundColor: "#111827",
        padding: 16,
        borderRadius: 14,
        alignItems: "center",
    },
    buttonDisabled: {
        opacity: 0.5,
    },
    buttonText: {
        color: "#fff",
        fontSize: 16,
        fontWeight: "600",
    },
});
