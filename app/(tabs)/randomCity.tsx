import React, { useEffect, useState } from "react";
import { StyleSheet, Text, TouchableOpacity, View, ScrollView, Dimensions } from "react-native";
import { LinearGradient } from 'expo-linear-gradient';
import * as Location from 'expo-location';
import { useTheme } from "@/context/ThemeContext";
import MapView, { Marker } from 'react-native-maps';

const { width } = Dimensions.get('window');
const {height} = Dimensions.get('window')

export default function RandomCity() {
    const { colors } = useTheme();

    const [errorMsg, setErrorMsg] = useState<string | null>(null);
    const [address, setAddress] = useState<Location.LocationGeocodedAddress | null>(null);
    const [mapLat, setMapLat] = useState<number | null>(null);
    const [mapLong, setMapLong] = useState<number | null>(null);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        (async () => {
            let { status } = await Location.requestForegroundPermissionsAsync();
            if (status !== 'granted') {
                setErrorMsg('Permission to access location was denied');
                return;
            }

            let loc = await Location.getCurrentPositionAsync({});
            updateLocation(loc.coords.latitude, loc.coords.longitude);
        })();
    }, []);

    const updateLocation = async (lat: number, long: number) => {
        setMapLat(lat);
        setMapLong(long);
        try {
            let addr = await Location.reverseGeocodeAsync({ latitude: lat, longitude: long });
            setAddress(addr[0]);
        } catch (e) {
            console.error(e);
        }
    };

    const generateNewLocation = async () => {
        setLoading(true);
        let foundLand = false;
        const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

        while (!foundLand) {
            const newLat = (Math.random() * 180) - 90;
            const newLong = (Math.random() * 360) - 180;

            try {
                const addresses = await Location.reverseGeocodeAsync({ latitude: newLat, longitude: newLong });
                if (addresses.length > 0 && (addresses[0].city || addresses[0].country)) {
                    await updateLocation(newLat, newLong);
                    foundLand = true;
                }
            } catch (error: any) {
                if (error.message.includes('rate limit')) await delay(1000);
            }
            await delay(500);
        }
        setLoading(false);
    };

    return (
        <View style={styles.container}>
            <LinearGradient
                colors={[colors.gradientStart, colors.gradientMiddle, colors.gradientEnd]}
                style={StyleSheet.absoluteFill}
            />

            <ScrollView contentContainerStyle={styles.scrollContent}>

                {/* THE MAP CARD */}
                <View style={[styles.mapCard, { borderColor: colors.accent }]}>
                    <MapView
                    mapType="hybridFlyover"
                        style={styles.map}
                        key={`${mapLat}-${mapLong}`}
                        region={{
                            latitude: mapLat ?? 0,
                            longitude: mapLong ?? 0,
                            latitudeDelta: 8,
                            longitudeDelta: 8,
                        }}
                    >
                        {mapLat && mapLong && (
                            <Marker coordinate={{ latitude: mapLat, longitude: mapLong }} />
                        )}
                    </MapView>

                    {/* ADDRESS OVERLAY */}
                    <View style={[styles.infoBox, {backgroundColor:colors.background}]}>
                        {address ? (
                            <>
                                <Text style={[styles.cityText, {color:colors.textPrimary}]}>{address.city || "Remote Area"}</Text>
                                <Text style={[styles.countryText, {color:colors.textSecondary}]}>{address.country}</Text>
                                <Text style={[styles.coordsText, {color:colors.secondaryTint}]}>
                                    {mapLat?.toFixed(4)}°, {mapLong?.toFixed(4)}°
                                </Text>
                            </>
                        ) : (
                            <Text style={[styles.loadingText, {color:colors.textPrimary}]}>Searching the globe...</Text>
                        )}
                    </View>
                </View>

                {/* GENERATE BUTTON */}
                <TouchableOpacity
                    style={[styles.btn, { backgroundColor: colors.buttonBackground }]}
                    onPress={generateNewLocation}
                    disabled={loading}
                >
                    <Text style={[styles.btnText, { color: colors.buttonText }]}>
                        {loading ? "Discovering..." : "Generate New Place"}
                    </Text>
                </TouchableOpacity>

                {errorMsg && <Text style={styles.errorText}>{errorMsg}</Text>}
            </ScrollView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    scrollContent: {
        alignItems: 'center',
        paddingTop: 60,
        paddingBottom: 40,
    },
    
    mapCard: {
        marginTop:width * 0.06,
        width: width * 0.9,
        height: 480,
        borderRadius: 30,
        overflow: 'hidden',
        borderWidth: 1,
        backgroundColor: '#fff',
        // Shadow for iOS
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.3,
        shadowRadius: 20,
        // Elevation for Android
        elevation: 10,
    },
    map: {
        flex: 1,
    },
    infoBox: {
        padding: 20,
    },
    cityText: {
        fontSize: 24,
        fontWeight: 'bold',
    },
    countryText: {
        fontSize: 18,
        color: '#666',
        marginTop: 4,
    },
    coordsText: {
        fontSize: 12,
        color: '#aaa',
        marginTop: 10,
        fontFamily: 'monospace',
    },
    loadingText: {
        fontSize: 16,
        color: '#666',
        fontStyle: 'italic',
    },
    btn: {
        marginTop: 40,
        paddingVertical: 18,
        paddingHorizontal: 40,
        borderRadius: 35,
        width: width * 0.7,
        alignItems: 'center',
    },
    btnText: {
        fontSize: 18,
        fontWeight: 'bold',
    },
    errorText: {
        color: 'red',
        marginTop: 20,
    }
});