import { router } from "expo-router";
import { Text, View, TouchableOpacity } from "react-native";

export default function WelcomeScreen() {
  console.log("[WELCOME] Rendering Welcome Screen");
  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "rgb(36,35,111)",
      }}
    >
      <Text style={{ color: "rgb(206,229,230)" }}>WELCOME.TSX</Text>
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
          console.log("[WELCOME] Navigating to Login Screen");
          router.push("/screens/login");
        }}
      >
        <Text>GO TO LOGIN</Text>
      </TouchableOpacity>
    </View>
  );
}
