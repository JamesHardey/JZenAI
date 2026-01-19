import React from "react";
import { View, ViewProps, Platform, StyleSheet } from "react-native";
import { BlurView } from "expo-blur";

interface GlassCardProps extends ViewProps {
  intensity?: number;
  tint?: "light" | "dark" | "default" | "systemThinMaterialDark";
  children: React.ReactNode;
  className?: string;
  contentClassName?: string;
}

export const GlassCard: React.FC<GlassCardProps> = ({
  children,
  style,
  intensity = 30,
  tint = "dark",
  className = "",
  contentClassName = "p-4",
  ...props
}) => {
  return (
    <View
      className={`rounded-2xl overflow-hidden border border-zen-border bg-zen-glass ${className}`}
      style={style}
      {...props}
    >
      <BlurView
        intensity={intensity}
        tint={tint}
        style={StyleSheet.absoluteFill}
      />
      <View className={`relative z-10 ${contentClassName}`}>{children}</View>
    </View>
  );
};
