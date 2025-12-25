import { useState } from 'react';
import { Alert, Text, Image, View, StyleSheet, TouchableOpacity, Dimensions, ScrollView } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { LinearGradient } from 'expo-linear-gradient';
import { useTheme } from '@/context/ThemeContext';

const { width } = Dimensions.get('window');
const {height} = Dimensions.get('window')

export default function ImagePickerExample() {
    const { colors } = useTheme();
    const [image, setImage] = useState<string | null>(null);

    const pickImage = async () => {
        const permissionResult = await ImagePicker.requestMediaLibraryPermissionsAsync();

        if (!permissionResult.granted) {
            Alert.alert('Permission required', 'Permission to access the media library is required.');
            return;
        }

        let result = await ImagePicker.launchImageLibraryAsync({
            mediaTypes: ImagePicker.MediaTypeOptions.Images, // Updated to standard format
            allowsEditing: true,
            aspect: [4, 3],
            quality: 1,
        });

        if (!result.canceled) {
            setImage(result.assets[0].uri);
        }
    };

    return (
        <View style={styles.container}>
            <LinearGradient
                colors={[colors.gradientStart, colors.gradientMiddle, colors.gradientEnd]}
                style={StyleSheet.absoluteFill}
            />

            <ScrollView contentContainerStyle={styles.scrollContent}>

                {/* THE ALBUM CARD */}
                <View style={[styles.albumCard, { borderColor: colors.accent }]}>
                    <View style={styles.imageArea}>
                        {image ? (
                            <Image source={{ uri: image }} style={styles.fullImage} />
                        ) : (
                            <View style={styles.placeholderContainer}>
                                <Text style={styles.placeholderText}>No image selected</Text>
                            </View>
                        )}
                    </View>

                    
                </View>

                {/* ACTION BUTTON */}
                <TouchableOpacity 
                    style={[styles.btn, { backgroundColor: colors.buttonBackground }]} 
                    onPress={pickImage}
                >
                    <Text style={[styles.btnText, { color: colors.buttonText }]}>
                        Pick a Photo
                    </Text>
                </TouchableOpacity>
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
    
    albumCard: {
        marginTop:height * 0.06,
        width: width * 0.9,
        height: 480,
        borderRadius: 30,
        overflow: 'hidden', 
        backgroundColor: '#fff',
        borderWidth: 1,
        // Elevation/Shadow
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.3,
        shadowRadius: 20,
        elevation: 10,
    },
    imageArea: {
        flex: 1, // 🚨 Takes up all remaining space above the InfoBox
        backgroundColor: '#f0f0f0',
        justifyContent: 'center',
        alignItems: 'center',
    },
    fullImage: {
        width: '100%',
        height: '100%',
        resizeMode: 'cover',
    },
    placeholderContainer: {
        alignItems: 'center',
    },
    placeholderText: {
        color: '#999',
        fontSize: 16,
        fontWeight: '500',
    },
    infoBox: {
        padding: 20,
        backgroundColor: 'white',
        borderTopWidth: 1,
        borderTopColor: '#f0f0f0',
    },
    labelTitle: {
        fontSize: 18,
        fontWeight: 'bold',
        color: '#1a1a1a',
    },
    labelSub: {
        fontSize: 14,
        color: '#666',
        marginTop: 4,
    },
    btn: {
        marginTop: 40,
        paddingVertical: 18,
        paddingHorizontal: 40,
        borderRadius: 35,
        width: width * 0.7,
        alignItems: "center",
        justifyContent: 'center',
    },
    btnText: {
        fontSize: 18,
        fontWeight: "bold",
    }
});