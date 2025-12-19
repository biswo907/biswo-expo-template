// app/_layout.tsx
import { AuthProvider } from "@/src/contexts/AuthContext";
import { ConfirmModalProvider } from "@/src/contexts/ConfirmModalContext";
import { QueryProvider } from "@/src/contexts/QueryProvider";
import { SnackbarProvider } from "@/src/contexts/SnackbarContext";
import { useFonts } from "expo-font";
import { Stack } from "expo-router";
import { StatusBar } from "react-native";

export default function RootLayout() {
  const [fontsLoaded] = useFonts({
    "Poppins-Thin": require("../assets/fonts/Poppins-Thin.ttf"),
    "Poppins-Light": require("../assets/fonts/Poppins-Light.ttf"),
    "Poppins-Regular": require("../assets/fonts/Poppins-Regular.ttf"),
    "Poppins-Medium": require("../assets/fonts/Poppins-Medium.ttf"),
    "Poppins-Bold": require("../assets/fonts/Poppins-Bold.ttf")
  });

  if (!fontsLoaded) return null;

  return (
    <>
      <QueryProvider>
        <AuthProvider>
          <SnackbarProvider>
            <ConfirmModalProvider>
              {/* StatusBar */}
              <StatusBar
                barStyle={"dark-content"}
                // backgroundColor="#ffffff"
                translucent={false}
              />

              <Stack
                screenOptions={{
                  headerShown: false
                }}
              />
            </ConfirmModalProvider>
          </SnackbarProvider>
        </AuthProvider>
      </QueryProvider>
    </>
  );
}
