import { router } from "expo-router";
import { Text, View, TouchableOpacity } from "react-native";

export default function HomeScreen() {
  console.log("[HOME] Rendering Home Screen");
  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "rgb(36,35,111)",
      }}
    >
      <Text style={{ color: "rgb(206,229,230)" }}>HOME.TSX</Text>
      <TouchableOpacity
        style={{
          marginTop: 20,
          backgroundColor: "rgb(238,239,91)",
          padding: 10,
          borderRadius: 5,
          width: "50%",
          alignItems: "center",
          justifyContent: "center",
        }}
        onPress={() => {
          console.log("[HOME] Navigating to Transcription Screen");
          router.push("/screens/transcription");
        }}
      >
        <Text>GO TO TRANSCRIPTION</Text>
      </TouchableOpacity>
      <TouchableOpacity
        style={{
          marginTop: 20,
          backgroundColor: "rgb(238,239,91)",
          padding: 10,
          borderRadius: 5,
          width: "50%",
          alignItems: "center",
          justifyContent: "center",
        }}
        onPress={() => {
          console.log("[HOME] Navigating to Documents Screen");
          router.push("/screens/documents");
        }}
      >
        <Text>GO TO DOCUMENTS</Text>
      </TouchableOpacity>
      <TouchableOpacity
        style={{
          marginTop: 20,
          backgroundColor: "rgb(238,239,91)",
          padding: 10,
          borderRadius: 5,
          width: "50%",
          alignItems: "center",
          justifyContent: "center",
        }}
        onPress={() => {
          console.log("[HOME] Navigating to LOGIN Screen");
          router.push("/screens/login");
        }}
      >
        <Text>GO TO LOGIN</Text>
      </TouchableOpacity>
      <TouchableOpacity
        style={{
          marginTop: 20,
          backgroundColor: "rgb(238,239,91)",
          padding: 10,
          borderRadius: 5,
          width: "50%",
          alignItems: "center",
          justifyContent: "center",
        }}
        onPress={() => {
          console.log("[HOME] Navigating to Settings Screen");
          router.push("/screens/settings");
        }}
      >
        <Text>GO TO SETTINGS</Text>
      </TouchableOpacity>
    </View>
  );
}
