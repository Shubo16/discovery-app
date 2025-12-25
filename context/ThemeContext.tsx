
import React, { createContext, useState, useContext, useEffect } from "react";
import { useColorScheme } from "react-native";


// 1. Define the structure for a single theme's colors
interface ThemeColors {
    background: string;
    textPrimary: string;
    textSecondary: string;
    buttonBackground: string;
    buttonText: string;
    primaryTint: string;
    secondaryTint:string;
    tabBarBackground: string;
    accent: string;
    gradientStart: string;
    gradientMiddle: string; // 🚨 NEW PROPERTY
    gradientEnd: string;
    sectionBody:string;
    error:string;


}

// 2. Define the two palettes
const LIGHT_COLORS: ThemeColors = {
    background: '#E5E5E5', // Light Gray background
    textPrimary: '#000000', // Black text
    textSecondary: '#011729',
    buttonBackground: '#4A90E2', // Blue button
    buttonText: '#FFFFFF',
    primaryTint: "#D3DAD9",
    secondaryTint:"",
    tabBarBackground: 'transparent',
    accent: "black",
    gradientStart: '#4c669f',  // Your original start
    gradientMiddle: '#3b5998', // Your original middle
    gradientEnd: '#192f6a',
    sectionBody:'',
    error:'red'
    


};

const DARK_COLORS: ThemeColors = {
    background: '#272623', // Dark background
    textPrimary: '#FFFFFF', // White text
    textSecondary: '#A5C5E4',
    buttonBackground: '#2A385F', // Darker Blue button
    buttonText: '#EAEAEA',
    gradientStart: '#2A385F',  // Your original start
    gradientMiddle: '#1D2640', // Your original middle
    gradientEnd: '#1B1B2A',
    primaryTint: '#00C9FF',
    secondaryTint:"",
    tabBarBackground: 'transparent',
    accent: "#607D9A",
    sectionBody:'',
    error:'red',



};

// 3. the context shape 
interface ThemeContextType {
    theme: 'light' | 'dark';
    isDark: boolean;
    colors: ThemeColors;      // This object holds the active colors
    toggleTheme: () => void;  // The switch function
}

// create the context with undefined initial value 
const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

// THE PROVIDER COMPONENT => crucial part of the react context api  Its the conoonent that actualy holds the global state and makes it available to the rest of our app

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const systemScheme = useColorScheme();

    const [theme, setTheme] = useState<'light' | 'dark'>('dark');

    const isDark = theme === 'dark';

    const colors = isDark ? DARK_COLORS : LIGHT_COLORS;

    const toggleTheme = () => {
        setTheme((prev) => (prev === 'light' ? 'dark' : 'light'))
    }

    useEffect(() => {
        if (systemScheme) {
            setTheme(systemScheme)
        }
    }, [systemScheme])

    return (
        <ThemeContext.Provider value={{ theme, isDark, colors, toggleTheme }}>
            {children}
        </ThemeContext.Provider>
    )
}


export const useTheme = () => {
    const context = useContext(ThemeContext);
    if (context === undefined) {
        throw new Error('useTheme must be used within a ThemeProvider');
    }
    return context;
};