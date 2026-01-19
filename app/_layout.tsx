import "../global.css";
import { Slot, Stack } from "expo-router";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { StatusBar } from "expo-status-bar";
import * as React from "react";
import { notificationService } from "../src/services/notificationService";
import {
  useFonts,
  Outfit_400Regular,
  Outfit_500Medium,
  Outfit_700Bold,
} from "@expo-google-fonts/outfit";
import { View, ActivityIndicator } from "react-native";

import { ToastProvider } from "../src/context/ToastContext";
import { ConfirmationProvider } from "../src/context/ConfirmationContext";

import { AnimatedSplashScreen } from "../src/components/ui/AnimatedSplashScreen";

export default function Layout() {
  const [fontsLoaded] = useFonts({
    "Outfit-Regular": Outfit_400Regular,
    "Outfit-Medium": Outfit_500Medium,
    "Outfit-Bold": Outfit_700Bold,
  });

  const [showSplash, setShowSplash] = React.useState(true);

  React.useEffect(() => {
    // Init notifications
    notificationService.registerForPushNotificationsAsync().catch(console.warn);
  }, [fontsLoaded]);

  if (!fontsLoaded) {
    return null;
  }

  if (showSplash) {
    return <AnimatedSplashScreen onFinish={() => setShowSplash(false)} />;
  }

  return (
    <ToastProvider>
      <ConfirmationProvider>
        <GestureHandlerRootView style={{ flex: 1 }}>
          <StatusBar style="light" />
          <Stack screenOptions={{ headerShown: false }} />
        </GestureHandlerRootView>
      </ConfirmationProvider>
    </ToastProvider>
  );
}
