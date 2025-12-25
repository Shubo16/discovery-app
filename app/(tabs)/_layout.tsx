// app/(tabs)/_layout.tsx

import { Tabs } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { StyleSheet, View } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import DarkModeButton from "@/components/DarkModeButton";
import { useTheme } from "@/context/ThemeContext";

export default function TabLayout() {
    // 🚨 Access the colors object from the theme context
    const { colors } = useTheme();

    // --- REMOVED HARDCODED COLORS ---
    // TAB_BG, ACTIVE_COLOR, INACTIVE_COLOR, HEADER_TITLE_COLOR are no longer needed
    // You must ensure you added properties like tint, tabIconDefault, and textPrimary 
    // to your ThemeColors interface!

    return (
        <View style={styles.container}>

            <LinearGradient
                // 🚨 Use dynamic gradient colors from context
                colors={[
                    colors.gradientStart,
                    colors.gradientMiddle,
                    colors.gradientEnd
                ]}                 style={styles.gradientBackground}
            />

            <Tabs
                sceneContainerStyle={{ backgroundColor: 'transparent' }}
                screenOptions={{
                    headerRight: () => (
                        // 🚨 Pass the dynamic text color to the button icon
                        <DarkModeButton color={colors.textPrimary} />
                    ),

                    headerTransparent: true,
                    headerStyle: { backgroundColor: 'transparent' },
                    headerTitleStyle: { color: colors.textPrimary }, // Use primary text color for header title
                    headerShadowVisible: false,

                    tabBarStyle: {
                        // 🚨 Use dynamic tab bar background
                        backgroundColor: colors.tabBarBackground,
                        borderTopColor: colors.accent, // Use inactive color for separation line
                        borderTopWidth: StyleSheet.hairlineWidth,
                        height: 90,
                        elevation: 0,
                        shadowOpacity: 0,
                        paddingBottom: 30,
                        paddingTop: 10,
                        zIndex: 1,
                    },

                    tabBarActiveTintColor: colors.tint,
                    tabBarInactiveTintColor: colors.accent,
                }}
            >
                {/* Home Screen */}
                <Tabs.Screen
                    name="index"
                    options={{
                        title: "Home",
                        tabBarIcon: ({ color }) => (
                            <Ionicons size={28} name="home-outline" color={color} />
                        )
                    }}
                />

                {/* Other Tabs */}
                <Tabs.Screen
                    name="randomCity"
                    options={{
                        title: "Random City",
                        tabBarIcon: ({ color }) => (<Ionicons size={28} name="earth-outline" color={color} />),
                    }}
                />

                <Tabs.Screen
                    name="pixabay"
                    options={{
                        title: "Pixabay",
                        tabBarIcon: ({ color }) => (<Ionicons size={28} name="shuffle-outline" color={color} />),
                    }}
                />
                <Tabs.Screen
                    name="album"
                    options={{
                        title: "Album",
                        tabBarIcon: ({ color }) => (<Ionicons size={28} name="cloud-outline" color={color} />),
                    }}
                />

                <Tabs.Screen
                    name="settings/index"
                    options={{
                        title: "Settings",
                        tabBarIcon: ({ color }) => (<Ionicons size={28} name="settings-outline" color={color} />),
                    }}
                />
                

            </Tabs>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    gradientBackground: {
        position: 'absolute',
        left: 0,
        right: 0,
        top: 0,
        bottom: 0,
    }
})