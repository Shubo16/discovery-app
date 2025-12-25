import { UserProvider } from "@/context/UserContext";
import { ThemeProvider, useTheme } from "../context/ThemeContext";
import { Stack } from "expo-router";

// 1. Create a "Content" component that can safely use the theme hooks
function RootLayoutContent() {
  const { colors } = useTheme();

  return (

    //  edit stacks from here when needed and then it will be auto managed in the component below 
    <Stack>
      {/* (tabs) is likely your main screen group */}
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
    </Stack>
  );
}

// 2. The main Layout only provides the Contexts
export default function RootLayout() {
  return (
    <ThemeProvider>
      <UserProvider>
        <RootLayoutContent />
      </UserProvider>
    </ThemeProvider>
  );
}