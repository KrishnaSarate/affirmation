import "../../global.css";

import {
  DMSans_400Regular,
  DMSans_500Medium,
  DMSans_600SemiBold,
} from "@expo-google-fonts/dm-sans";
import { Fraunces_500Medium, Fraunces_600SemiBold } from "@expo-google-fonts/fraunces";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useFonts } from "expo-font";
import { Stack } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { StatusBar } from "expo-status-bar";
import { TourProvider } from "guideway";
import { useEffect, type ReactNode } from "react";
import { StyleSheet, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { tours } from "@/tour";

SplashScreen.preventAutoHideAsync();

function AppTourProvider({ children }: { children: ReactNode }) {
  const insets = useSafeAreaInsets();

  return (
    <TourProvider
      tours={tours}
      storage={AsyncStorage}
      insets={insets}
      colorScheme="light"
      defaultCutout={{ shape: "rounded", padding: 8, radius: 14 }}
      theme={{
        overlayColor: "rgba(20, 12, 16, 0.78)",
        accent: "#E11D48",
        tooltip: {
          backgroundColor: "#FFFFFF",
          titleColor: "#2A1F24",
          textColor: "#8A6F78",
          borderRadius: 18,
          padding: 18,
          maxWidth: 320,
          fontFamily: "DMSans_400Regular",
        },
        labels: {
          next: "Next",
          back: "Back",
          skip: "Skip",
          done: "Got it",
        },
      }}
    >
      {children}
    </TourProvider>
  );
}

export default function RootLayout() {
  const [loaded, error] = useFonts({
    DMSans_400Regular,
    DMSans_500Medium,
    DMSans_600SemiBold,
    Fraunces_500Medium,
    Fraunces_600SemiBold,
  });

  useEffect(() => {
    if (loaded || error) SplashScreen.hideAsync();
  }, [loaded, error]);

  if (!loaded && !error) return null;

  return (
    <View style={styles.root}>
      <StatusBar style="dark" />
      <AppTourProvider>
        <Stack screenOptions={{ headerShown: false, animation: "fade" }} />
      </AppTourProvider>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: "#FFF7F2",
  },
});
