import React, { useState } from 'react';
import {
    StyleSheet,
    SafeAreaView,
    ScrollView,
    View,
    Text,
    TouchableOpacity,
    Switch,
    Image
} from 'react-native';
import { useTheme } from '@/context/ThemeContext';
import { Feather } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { useUser } from '@/context/UserContext';



export default function Settings() {
    const { colors } = useTheme();
    const { name, email, profilePic } = useUser();
    const router = useRouter();

    const [form, setForm] = useState({
        emailNotifications: true,
        pushNotifications: false,
    });

    const placeHolder = require('@/assets/images/default-avatar-icon-of-social-media-user-vector.jpg');

    // FIX: Changed 'url' to 'uri' for dynamic images
    const imageSource = profilePic ? { uri: profilePic } : placeHolder;

    return (
        <SafeAreaView style={{ flex: 1 }}>
            <LinearGradient
                colors={[colors.gradientStart, colors.gradientMiddle, colors.gradientEnd]}
                style={styles.gradientBackground}
            />

            <ScrollView contentContainerStyle={styles.content}>
                {/* ACCOUNT SECTION */}
                <View style={styles.section}>
                    <Text style={[styles.sectionTitle, { color: colors.textPrimary }]}>Account</Text>
                    <View style={[styles.sectionBody, { backgroundColor: colors.background }]}>
                        <TouchableOpacity
                            onPress={() => router.push('/account')}
                            style={[styles.profile, { backgroundColor: colors.background }]}>
                            <Image source={imageSource} style={styles.profileAvatar} />
                            <View style={styles.profileBody}>
                                <Text style={[styles.profileName, { color: colors.textPrimary }]}>{name}</Text>
                                <Text style={[styles.profileHandle, { color: colors.textSecondary }]}>{email}</Text>
                            </View>
                            <Feather color={colors.accent} name="chevron-right" size={22} />
                        </TouchableOpacity>
                    </View>
                </View>

                {/* PREFERENCES SECTION */}
                <View style={styles.section}>
                    <Text style={[styles.sectionTitle, { color: colors.textPrimary }]}>Preferences</Text>
                    <View style={[styles.sectionBody, { backgroundColor: colors.background }]}>
                        <View style={[styles.rowWrapper, styles.rowFirst, { backgroundColor: colors.background }]}>
                            <TouchableOpacity style={styles.row} onPress={() => router.push('/languages')}>
                                <Text style={[styles.rowLabel, { color: colors.textPrimary }]}>Language</Text>
                                <View style={styles.rowSpacer} />
                                <Text style={[styles.rowValue, { color: colors.textSecondary }]}>English</Text>
                                <Feather color={colors.accent} name="chevron-right" size={19} />
                            </TouchableOpacity>
                        </View>

                        <View style={[styles.rowWrapper, { backgroundColor: colors.background }]}>
                            <TouchableOpacity style={styles.row}>
                                <Text style={[styles.rowLabel, { color: colors.textPrimary }]}>Location</Text>
                                <View style={styles.rowSpacer} />
                                <Text style={[styles.rowValue, { color: colors.textSecondary }]}>Los Angeles, CA</Text>
                                <Feather color={colors.accent} name="chevron-right" size={19} />
                            </TouchableOpacity>
                        </View>

                        <View style={[styles.rowWrapper, { backgroundColor: colors.background }]}>
                            <View style={styles.row}>
                                <Text style={[styles.rowLabel, { color: colors.textPrimary }]}>Email Notifications</Text>
                                <View style={styles.rowSpacer} />
                                <Switch
                                    onValueChange={emailNotifications => setForm({ ...form, emailNotifications })}
                                    value={form.emailNotifications}
                                />
                            </View>
                        </View>

                        <View style={[styles.rowWrapper, styles.rowLast, { backgroundColor: colors.background }]}>
                            <View style={styles.row}>
                                <Text style={[styles.rowLabel, { color: colors.textPrimary }]}>Push Notifications</Text>
                                <View style={styles.rowSpacer} />
                                <Switch
                                    onValueChange={pushNotifications => setForm({ ...form, pushNotifications })}
                                    value={form.pushNotifications}
                                />
                            </View>
                        </View>
                    </View>
                </View>

                {/* LOGOUT */}
                <View style={styles.section}>
                    <View style={[styles.sectionBody, { backgroundColor: colors.background }]}>
                        <TouchableOpacity style={[styles.row, { justifyContent: 'center' }]}>
                            <Text style={[styles.rowLabel, styles.rowLabelLogout, { color: colors.accent }]}>
                                Log Out
                            </Text>
                        </TouchableOpacity>
                    </View>
                </View>

                <Text style={[styles.contentFooter, { color: colors.textSecondary }]}>App Version 1.0</Text>
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    gradientBackground: {
        position: 'absolute',
        left: 0, right: 0, top: 0, bottom: 0,
    },
    content: {
        paddingHorizontal: 16,
        paddingTop: 20,
    },
    section: {
        paddingVertical: 12,
    },
    sectionTitle: {
        margin: 8,
        marginLeft: 12,
        fontSize: 13,
        fontWeight: '500',
        textTransform: 'uppercase',
    },
    sectionBody: {
        borderRadius: 12,
        // FIX: overflow hidden clips the square rows to the rounded container
        overflow: 'hidden',
        elevation: 2,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.2,
        shadowRadius: 1.41,
    },
    profile: {
        padding: 12,
        flexDirection: 'row',
        alignItems: 'center',
    },
    profileAvatar: {
        width: 60, height: 60,
        borderRadius: 30,
        marginRight: 12,
    },
    profileBody: {
        flex: 1,
    },
    profileName: {
        fontSize: 18,
        fontWeight: '600',
    },
    profileHandle: {
        fontSize: 14,
    },
    row: {
        height: 50,
        flexDirection: 'row',
        alignItems: 'center',
        paddingRight: 12,
    },
    rowWrapper: {
        paddingLeft: 16,
        borderTopWidth: 1,
        borderColor: 'rgba(150, 150, 150, 0.1)', // Subtle line that works in both modes
    },
    rowFirst: {
        borderTopWidth: 0, // Remove top line from first item
    },
    rowLabel: {
        fontSize: 16,
    },
    rowSpacer: {
        flex: 1,
    },
    rowValue: {
        fontSize: 15,
        marginRight: 4,
    },
    rowLabelLogout: {
        textAlign: 'center',
        fontWeight: '700',
    },
    contentFooter: {
        marginTop: 24,
        fontSize: 12,
        textAlign: 'center',
        paddingBottom: 40,
    },
});