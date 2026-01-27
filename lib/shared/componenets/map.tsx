import {useEffect, useRef, useState} from "react";
import {View, Text, StyleSheet, TouchableOpacity, ActivityIndicator} from "react-native";
import MapView, {Region} from "react-native-maps";
import * as Location from "expo-location";
import {Ionicons} from "@expo/vector-icons";

const INITIAL_REGION: Region = {
    latitude: 33.3152, // Baghdad fallback
    longitude: 44.3661,
    latitudeDelta: 0.01,
    longitudeDelta: 0.01,
};

export default function LocationPicker({
                                           onConfirm,
                                           onPrev,
                                           isLoading = false,
                                       }: {
    onConfirm: (location: { latitude: number; longitude: number }) => void;
    onPrev: () => void;
    isLoading?: boolean;
}) {
    const mapRef = useRef<MapView>(null);
    const [region, setRegion] = useState<Region>(INITIAL_REGION);

    useEffect(() => {
        (async () => {
            const {status} =
                await Location.requestForegroundPermissionsAsync();
            if (status !== "granted") return;

            const location = await Location.getCurrentPositionAsync({});
            const newRegion = {
                latitude: location.coords.latitude,
                longitude: location.coords.longitude,
                latitudeDelta: 0.01,
                longitudeDelta: 0.01,
            };

            setRegion(newRegion);
            mapRef.current?.animateToRegion(newRegion, 800);
        })();
    }, []);

    return (
        <View style={styles.container}>
            <MapView
                ref={mapRef}
                style={StyleSheet.absoluteFillObject}
                initialRegion={region}
                onRegionChangeComplete={(r) => setRegion(r)}
            />

            {/* Center Pin */}
            <View style={styles.pinContainer}>
                <Ionicons name="location-sharp" size={40} color="#e11d48"/>
            </View>

            {/* Buttons */}
            <View style={styles.footer}>
                <TouchableOpacity
                    style={[styles.button, isLoading && styles.buttonDisabled]}
                    disabled={isLoading}
                    onPress={() =>
                        onConfirm({
                            latitude: region.latitude,
                            longitude: region.longitude,
                        })
                    }
                >
                    {isLoading ? (
                        <ActivityIndicator size="small" color="#fff"/>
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
                        <ActivityIndicator size="small" color="#1f2937"/>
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
