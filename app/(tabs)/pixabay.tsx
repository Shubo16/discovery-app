import { getRandomPixabayImage } from "@/apiManager/pixabayApi";
import React, { useState } from "react";
import { Text, View, StyleSheet, TouchableOpacity, Image, ScrollView, Dimensions } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { useTheme } from "@/context/ThemeContext";

const { width } = Dimensions.get('window');
const { height } = Dimensions.get('window');

export default function Pixabay() {
    const { colors } = useTheme();
    const [image, setImage] = useState("");
    const [imageError, setImageError] = useState("");
    const [imageDescription, setimageDescription] = useState("");
    const [loading, setLoading] = useState(false);

    const getImage = async () => {
        try {
            setLoading(true);
            setImageError("");
            const imageData = await getRandomPixabayImage();
            setImage(imageData.url);
            setimageDescription(imageData.description);
        } catch (error) {
            setImageError("Failed to fetch image.");
            console.error("Image generation failed:", error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <View style={styles.fullScreenContainer}>
            <LinearGradient
                colors={[colors.gradientStart, colors.gradientMiddle, colors.gradientEnd]}
                style={StyleSheet.absoluteFill}
            />

            <ScrollView contentContainerStyle={styles.scrollContent}>

                {/* THE IMAGE CARD */}
                <View style={[styles.imageCard, { borderColor: colors.accent }]}>
                    
                    {/* TOP AREA: IMAGE HERO */}
                    <View style={styles.imageArea}>
                        {image ? (
                            <Image source={{ uri: image }} style={styles.fullImage} />
                        ) : (
                            <View style={styles.placeholderContainer}>
                                <Ionicons name="image-outline" size={60} color="#ccc" />
                                <Text style={styles.placeholderText}>No image generated</Text>
                            </View>
                        )}
                    </View>

                    {/* BOTTOM AREA: INFO BOX */}
                    <View style={[styles.infoBox, {backgroundColor:colors.background}]}>
                        <Text style={[styles.labelTitle, {color:colors.textSecondary}]}>
                            {imageDescription ? "Description" : "Ready?"}
                        </Text>
                        <Text style={[styles.descriptionText, {color:colors.textPrimary}]}>
                            {imageDescription 
                                ? imageDescription.split(',')[0].toUpperCase() 
                                : "Click the button to roll the dice and see what appears!"}
                        </Text>
                        {imageError ? <Text style={[styles.errorText, {color:colors.error}]}>{imageError}</Text> : null}
                    </View>
                </View>

                {/* GENERATE BUTTON */}
                <TouchableOpacity 
                    style={[styles.btn, { backgroundColor: colors.buttonBackground }]} 
                    onPress={getImage}
                    disabled={loading}
                >
                    <Ionicons size={24} name="dice" color={colors.buttonText} style={{ marginRight: 10 }} />
                    <Text style={[styles.btnText, { color: colors.buttonText }]}>
                        {loading ? "Rolling..." : "Generate"}
                    </Text>
                </TouchableOpacity>
            </ScrollView>
        </View>
    );
}

const styles = StyleSheet.create({
    fullScreenContainer: {
        flex: 1,
    },
    scrollContent: {
        alignItems: 'center',
        paddingTop: 60,
        paddingBottom: 40,
    },
    imageCard: {
        marginTop:height * 0.06,
        width: width * 0.9,
        height: 480, // Slightly taller to accommodate text
        borderRadius: 30,
        overflow: 'hidden', // 🚨 Clips the image to the corners
        borderWidth: 1,
        // Shadows
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.3,
        shadowRadius: 20,
        elevation: 10,
    },
    imageArea: {
        flex: 1, // 🚨 Takes up all available space top-down
        justifyContent: 'center',
        alignItems: 'center',
    },
    fullImage: {
        width: '100%',
        height: '100%',
        resizeMode: 'cover', // 🚨 Makes image fill the whole top area
    },
    placeholderContainer: {
        alignItems: 'center',
    },
    placeholderText: {
        marginTop: 10,
        fontWeight: '600',
    },
    infoBox: {
        padding: 20,
        minHeight: 120, // Ensures consistency
    },
    labelTitle: {
        fontSize: 14,
        fontWeight: 'bold',
        textTransform: 'uppercase',
        marginBottom: 5,
    },
    descriptionText: {
        fontSize: 18,
        fontWeight: '600',
        color: '#333',
    },
    errorText: {
        color: 'red',
        fontSize: 12,
        marginTop: 5,
    },
    btn: {
        flexDirection: 'row',
        marginTop: 40,
        paddingVertical: 18,
        paddingHorizontal: 40,
        borderRadius: 35,
        width: width * 0.7,
        alignItems: 'center',
        justifyContent: 'center',
    },
    btnText: {
        fontSize: 18,
        fontWeight: "700",
    },
});