import React from "react";
import { View, StatusBar } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

interface ScreenLayoutProps {
  children: React.ReactNode;
  className?: string;
}

export const ScreenLayout: React.FC<ScreenLayoutProps> = ({
  children,
  className = "",
}) => {
  return (
    <View className="flex-1 bg-zen-black">
      <StatusBar barStyle="light-content" backgroundColor="#000000" />
      <SafeAreaView
        className={`flex-1 ${className}`}
        edges={["top", "left", "right", "bottom"]}
      >
        {children}
      </SafeAreaView>
    </View>
  );
};
