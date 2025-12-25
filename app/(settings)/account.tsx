import { useTheme } from "@/context/ThemeContext"
import { Feather } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { useState } from "react";
import { View, StyleSheet, Text, TouchableOpacity, TextInput, Image } from "react-native";
import { useUser } from "@/context/UserContext";
import * as ImagePicker from 'expo-image-picker';
import { Stack } from "expo-router";






export default function Account() {
    const { colors } = useTheme();
    const { name: globalName, email: globalEmail, profilePic: globalProfilePic, updateUser } = useUser();
    // Data State
    const [name, setName] = useState(globalName)
    const [email, setEmail] = useState(globalEmail);
    const [profilePic, setProfilePic] = useState(globalProfilePic);

    // UI State thats being edited 
    const [editingName, setEditingName] = useState(false);
    const [editingEmail, setEditingEmail] = useState(false);
    const [editingProfilePic, setEditingProfilePic] = useState(false);



    const handleSaveName = () => {
        updateUser({ name: name })
        // then turn off editing mode 
        setEditingName(false)
    }
    const handleSaveEmail = () => {
        updateUser({ email: email })
        // then turn off editing mode 

        setEditingEmail(false);

    }

    const updateProfilePic = async () => {

        // ask for permission and retrieve the initial data, that being the image library and the image itself 
        let result = await ImagePicker.launchImageLibraryAsync({
            mediaTypes: ImagePicker.MediaTypeOptions.Images,
            allowsEditing: true,
            aspect: [1, 1],
            quality: 1
        });

        //2. check if the user has selected an image 
        if (!result.canceled) {
            const newUri = result.assets[0].uri;

            updateUser({ profilePic: newUri })
        }




    }


    return (
        <View style={[styles.mainContainer]}>
                         <Stack.Screen
                options={{
                    headerShown: true,
                    headerTitle: "Profile Settings",
                    headerTransparent: true,
                    headerTintColor: colors.accent, // Now this will work!
                    headerTitleStyle: { color: colors.textPrimary },
                    headerPressColor: ' transparent',
                    
                }}
            />

            <LinearGradient
                colors={[
                    colors.gradientStart,
                    colors.gradientMiddle,
                    colors.gradientEnd
                ]} style={styles.gradientBackground}
            />
            <View style={styles.boxesContainer}>



                {/* PROFILE PHOTO SECTION */}
                <TouchableOpacity
                    onPress={updateProfilePic} // 🚨 Launch the picker directly on press
                    style={[styles.box, styles.profilePhotoBox, { backgroundColor: colors.background }]}
                >
                    <Text style={{ color: colors.textPrimary }}>Profile Photo</Text>

                    {/* 🚨 Display the actual Image component here */}
                    {/* We need the profilePic state to decide what to show */}
                    <Image
                        source={{ uri: globalProfilePic || 'https://default-placeholder.com/default-avatar.png' }}
                        style={styles.profileAvatarDisplay}
                    />

                    {/* You might add an icon over the image to show it's editable */}
                    <Feather
                        name="camera"
                        size={24}
                        color={colors.accent}
                        style={styles.cameraIconOverlay}
                    />
                </TouchableOpacity>
                {/* NAME SECTION */}

                <View style={[styles.box, { backgroundColor: colors.background }]}>
                    <Text style={{ color: colors.textPrimary }}>Name</Text>
                    {editingName ? (
                        // EDIT MODE
                        <TextInput
                            value={name}
                            onChangeText={setName}
                            style={[styles.input, { color: colors.textSecondary, borderColor: colors.accent }]}
                            autoFocus
                        />
                    ) : (
                        // VIEW MODE
                        <Text style={[styles.value, { color: colors.textPrimary }]}>
                            {name}
                        </Text>
                    )}

                    {/* THE BUTTON */}
                    <TouchableOpacity
                        onPress={() => {
                            if
                                (editingName) {
                                handleSaveName();
                            } else {
                                setEditingName(true);
                            }
                        }}
                        style={styles.iconButton}
                    >
                        {/* Swap icon based on state too! */}
                        <Feather
                            name={editingName ? "check" : "edit-2"}
                            size={18}
                            color={colors.accent}
                        />
                    </TouchableOpacity>
                </View>

                {/* EMAIL SECTION  */}

                <View style={[styles.box, { backgroundColor: colors.background }]}>
                    <Text style={{ color: colors.textPrimary }}>Email</Text>
                    {editingEmail ? (
                        // EDIT MODE
                        <TextInput
                            value={email}
                            onChangeText={setEmail}
                            style={[styles.input, { color: colors.textSecondary, borderColor: colors.accent }]}
                            autoFocus
                        />
                    ) : (
                        // VIEW MODE
                        <Text style={[styles.value, { color: colors.textPrimary }]}>
                            {email}
                        </Text>
                    )}

                    {/* THE BUTTON */}
                    <TouchableOpacity
                        onPress={() => {
                            if
                                (editingEmail) {
                                handleSaveEmail();
                            } else {
                                setEditingEmail(true);
                            }
                        }}
                        style={styles.iconButton}
                    >
                        <Feather
                            name={editingEmail ? "check" : "edit-2"}
                            size={18}
                            color={colors.accent}
                        />
                    </TouchableOpacity>
                </View>
            </View>



        </View >
    )
}




const styles = StyleSheet.create({
    mainContainer: {
        flex: 1
    },
    gradientBackground: {
        position: 'absolute',
        left: 0,
        right: 0,
        top: 0,
        bottom: 0,
    },
    boxesContainer: {
        flexDirection: 'column',
        padding: 16,
        gap: 12, // Adds space between the two boxes
        marginTop: 100,
        height: "auto"
    },
    box: {
        padding: 16,
        borderRadius: 12,
        justifyContent: 'center',

    }, label: {
        fontSize: 12,
        marginBottom: 8,
        textTransform: 'uppercase',

    },
    value: {
        fontSize: 16,
        fontWeight: '600',
        marginTop: 20


    },
    input: {
        fontSize: 16,
        fontWeight: '600',
        borderBottomWidth: 1,
        paddingBottom: 2,
        marginTop: 20
    },
    iconButton: {
        position: 'absolute',
        top: 10,
        right: 10,
    },
    profilePhotoBox: {
        alignItems: 'center', // Center content horizontally
    },
    profileAvatarDisplay: {
        width: 100,
        height: 100,
        borderRadius: 50, // Make it a circle
        marginTop: 10,
        marginBottom: 10,
    },
    cameraIconOverlay: {
        position: 'absolute',
        bottom: 20, // Position it nicely over the bottom of the photo
        right: 30,
        padding: 5,
        borderRadius: 999,
    }
})

const accountDetails = [
    {

    }
]