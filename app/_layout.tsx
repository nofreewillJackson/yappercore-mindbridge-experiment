import { Stack } from "expo-router";

export default function RootLayout() {
  // This is the root layout for the app.
  // It can be used to define global styles, providers, or other components that should wrap
  // all screens in the app.
  // For example, you can add a global context provider here.
  // You can also use this layout to define a common header or footer for all screens.
  // If you want to add a header or footer, you can do so by returning a component that includes

  return (
    <Stack>
      {/* Define the default screen for the app */}
      <Stack.Screen name="index" options={{ title: "Home" }} />
      {/* Add other screens here as needed */}
    </Stack>
  );
}
