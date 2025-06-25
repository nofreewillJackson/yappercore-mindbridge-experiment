import { Stack } from "expo-router";

/**
 * The `_layout.tsx` file defines the navigation layout and structure for all routes
 * at its directory level and below. In an Expo Router project, it acts like a wrapper
 * that can provide navigators (e.g. Stack, Tabs) and persistent UI (headers, footers, etc).
 *
 * All screens in the same directory as this file will render within the layout defined here.
 * This file is essential to create navigation hierarchies such as stacks or tab groups.
 */

//? when implementing authentication, wrap the entire app in an authentication provider
//? to manage user state and access control across all screens.
//? This allows you to conditionally render screens based on authentication status.
// import { AuthProvider } from "../context/AuthContext"; // Example context provider
// this comment is for @JoshuaEgwa, @A-J21, @AzureVauban, and @EathenW

export default function RootLayout() {
  console.log("[_LAYOUT] Rendering Layout Screen");
  return (
    <Stack>
      {/* Define the default screen for the app */}
      <Stack.Screen
        name="index"
        options={{
          title: "Index",
          headerShown: false,
          animation: "none",
          gestureEnabled: true,
          statusBarHidden: false,
          //presentation: "none",
        }}
      />

      {/* Authentication Screens */}
      <Stack.Screen
        name="screens/welcome"
        options={{
          title: "Welcome",
          headerShown: false,
          animation: "slide_from_bottom",
          gestureEnabled: true,
          statusBarHidden: false,
          presentation: "modal",
        }}
      />
      <Stack.Screen
        name="screens/login"
        options={{
          title: "Sign-In",
          headerShown: false,
          animation: "slide_from_bottom",
          gestureEnabled: true,
          statusBarHidden: false,
          presentation: "modal",
        }}
      />
      <Stack.Screen
        name="screens/register"
        options={{
          title: "Sign-Up",
          headerShown: false,
          animation: "slide_from_bottom",
          gestureEnabled: true,
          statusBarHidden: false,
          presentation: "modal",
        }}
      />

      {/* Main Application Screens */}
      <Stack.Screen
        name="screens/home"
        options={{
          title: "Home",
          headerShown: false,
          animation: "slide_from_bottom",
          gestureEnabled: true,
          statusBarHidden: false,
          presentation: "modal",
        }}
      />
      <Stack.Screen
        name="screens/documents"
        options={{
          title: "Documents",
          headerShown: false,
          animation: "slide_from_bottom",
          gestureEnabled: true,
          statusBarHidden: false,
          presentation: "modal",
        }}
      />
      <Stack.Screen
        name="screens/transcription"
        options={{
          title: "Transcription",
          headerShown: false,
          animation: "slide_from_bottom",
          gestureEnabled: true,
          statusBarHidden: false,
          presentation: "modal",
        }}
      />
      <Stack.Screen
        name="screens/settings"
        options={{
          title: "Settings",
          headerShown: false,
          animation: "slide_from_bottom",
          gestureEnabled: true,
          statusBarHidden: false,
          presentation: "modal",
        }}
      />
    </Stack>
  );
}
