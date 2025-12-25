// components/DarkModeButton.tsx

import { Ionicons } from "@expo/vector-icons";
import { TouchableOpacity, StyleSheet } from "react-native"; 

import { useTheme } from '../context/ThemeContext'; 

// This component now receives color and styling info from the Context, 
// not via props or device-level hooks.
const DarkModeButton = () => {
    
    // 🚨 1. USE THE CONTEXT HOOK to get state and the toggle function
    const { isDark, toggleTheme, colors } = useTheme(); 

    // 🚨 2. The toggle logic is handled by the Context, 
    // we just call the function we received.
    // We also use the 'colors.tint' property from the context for the icon color.

    // Icon selection logic: show the icon for the mode the user is switching TO.
    const iconName = isDark ? 'sunny-outline' : 'moon-outline';

    return (
        // 🚨 3. Use the Context's toggle function
        <TouchableOpacity onPress={toggleTheme} style={styles.button}>
            {/* 🚨 4. Use the Context's tint color for the icon */}
            <Ionicons name={iconName} size={24} color={colors.tint} /> 
        </TouchableOpacity>
    );
};

// Export as default
export default DarkModeButton;

const styles = StyleSheet.create({
    button: {
        marginRight: 15,
        padding: 5, 
    },
});