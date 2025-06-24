import { Stack } from "expo-router";

/**
 * The `_layout.tsx` file defines the navigation layout and structure for all routes
 * at its directory level and below. In an Expo Router project, it acts like a wrapper
 * that can provide navigators (e.g. Stack, Tabs) and persistent UI (headers, footers, etc).
 *
 * All screens in the same directory as this file will render within the layout defined here.
 * This file is essential to create navigation hierarchies such as stacks or tab groups.
 */

export default function RootLayout() {
  return (
    <Stack>
      {/* Define the default screen for the app */}
      <Stack.Screen name="index" options={{ title: "Home" }} />
      {/* Add other screens here as needed */}
    </Stack>
  );
}
