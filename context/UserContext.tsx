import React, { createContext, useContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';// 1. Define the shape of your user data



// 1. define the shape of ur data, aka we create our interface/Types
type UserContextType = {
    name: string;
    email: string;
    profilePic: string;
    updateUser: (details: { name?: string; email?: string, profilePic?: string }) => void;
};

const UserContext = createContext<UserContextType | undefined>(undefined);

export const UserProvider = ({ children }: { children: React.ReactNode }) => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [profilePic, setProfilePic] = useState('')
    // 2. Load data when app starts
    useEffect(() => {
        const loadUserData = async () => {
            try {
                const savedName = await AsyncStorage.getItem('userName');
                const savedEmail = await AsyncStorage.getItem('userEmail');
                const savedProfilePic = await AsyncStorage.getItem('profilePic')
                if (savedName) setName(savedName);
                if (savedEmail) setEmail(savedEmail);
                if (savedProfilePic) setProfilePic(savedProfilePic);
            } catch (e) {
                console.log('Failed to load user data');
            }
        };
        loadUserData();
    }, []);

    // 3. Function to update data and save to disk
    const updateUser = async (details: { name?: string; email?: string, profilePic?: string }) => {
        try {
            if (details.name !== undefined) {
                setName(details.name);
                await AsyncStorage.setItem('userName', details.name);
            }
            if (details.email !== undefined) {
                setEmail(details.email);
                await AsyncStorage.setItem('userEmail', details.email);
            }
            if (details.profilePic !== undefined) {
                setProfilePic(details.profilePic);
                await AsyncStorage.setItem('profilePic', details.profilePic);
            }
        } catch (e) {
            console.log('Failed to save user data');
        }
    };

    return (
        <UserContext.Provider value={{ name, email, profilePic, updateUser }}>
            {children}
        </UserContext.Provider>
    );
};

// 4. Custom hook to use it easily
export const useUser = () => {
    const context = useContext(UserContext);
    if (!context) throw new Error('useUser must be used within a UserProvider');
    return context;
};