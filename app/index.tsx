import { Text, View } from "react-native";

/**
 * The `index.tsx` file is the main entry point for a React Native (Expo) app using Expo Router.
 * It is required to render the root layout stack or slot navigator.
 * This file ensures your app has a valid navigation hierarchy and is the first point of rendering.
 *
 * Without this file, Expo Router may fail to load the layout correctly,
 * especially if no default screen is defined in the root of the app directory.
 */

export default function Index() {
  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Text>Edit app/index.tsx to edit this screen.</Text>
    </View>
  );
}
