import { Redirect } from "expo-router";
import { useStore } from "../src/store/useStore";
import { View } from "react-native";
import { useEffect, useState } from "react";

export default function Index() {
  const { settings } = useStore();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return <View style={{ flex: 1, backgroundColor: "black" }} />;
  }

  if (settings.hasCompletedOnboarding) {
    return <Redirect href="/dashboard" />;
  }
  return <Redirect href="/onboarding" />;
}
