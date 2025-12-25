import { Link } from "expo-router";
import { StyleSheet, Text, View } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { useTheme } from "@/context/ThemeContext";
import { Ionicons } from "@expo/vector-icons";

export default function Index() {
  const { colors } = useTheme();

  return (
    <View style={styles.container}>
      <LinearGradient
        colors={[
          colors.gradientStart,
          colors.gradientMiddle,
          colors.gradientEnd
        ]} style={styles.gradientBackground}
      />
      {/* Heading at the top */}

      {/* Menu items container */}
      <View style={styles.menuWrapper}>
        {menuItems.map((menu, index) => (
          <View style={[styles.menuContainer, { backgroundColor: colors.background, borderColor: colors.accent, shadowColor: colors.textPrimary, }]} key={index}>
            <Link href={menu.link as const} >
              <View style={styles.menuContent}>
                <Ionicons name={menu.iconName} size={24} color={colors.accent} style={styles.menuIcon}></Ionicons>
                <Text style={[styles.menuTitle, { color: colors.textPrimary }]}>{menu.title}</Text>
                <Text style={[styles.menuDescription, { color: colors.textSecondary }]}>{menu.description}</Text>
              </View>
            </Link>
          </View>
        ))}
      </View>
    </View>
  );
}

const menuItems = [
  {
    title: "Random City",
    description: "Click here and find out what city you should travel to next!",
    link: "/randomCity",
    iconName: "earth-outline"
  },
  {
    title: "Pixabay",
    description: "I wonder what image will resonate with you today!",
    link: "/pixabay",
    iconName: "shuffle-outline"

  },
  {
    title: "Album",
    description: "I wonder what's in my photo album",
    link: "/album",
    iconName: "cloud-outline"

  },
  {
    title: "Settings",
    description: "Click to view the settings page",
    link: "/settings",
    iconName: "settings-outline"

  }
];

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 0,
  },
  gradientBackground: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: 0,
    bottom: 0,
  },
  menuWrapper: {
    flex: 1,
    flexDirection: "row",
    flexWrap: "wrap",
    marginTop: 150,
    justifyContent: "space-between",
    paddingHorizontal: 20,
  },
  menuContainer: {
    borderWidth: 1,
    padding: 20,
    borderRadius: 10,
    marginBottom: 20, // This keeps the vertical spacing between rows
    alignItems: "center",
    justifyContent: "center",
    width: "45%",
    height: "auto",
  },
  menuContent: {
    alignItems: "center",
    marginVertical: 1
  },
  menuIcon: {
    marginBottom: 4
  },
  menuTitle: {
    fontWeight: "bold",
    fontSize: 18,
    marginBottom: 6,
    textTransform: "capitalize"
  },
  menuDescription: {
    textAlign: "center",
  },
});