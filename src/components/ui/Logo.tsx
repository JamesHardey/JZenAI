import React from "react";
import { View } from "react-native";
import { Zap } from "lucide-react-native";
import { ThemedText } from "./ThemedText";

interface LogoProps {
  size?: number;
  showText?: boolean;
  color?: string;
  iconColor?: string;
}

export const Logo: React.FC<LogoProps> = ({
  size = 48,
  showText = true,
  color = "white",
  iconColor = "white",
}) => {
  const iconSize = size * 0.6; // Icon is 60% of container
  const textSize = size * 0.5; // Text is 50% of container height

  return (
    <View className="flex-row items-center">
      <View
        style={{
          width: size,
          height: size,
          backgroundColor: "#6366f1", // Indigo-500
          borderRadius: size * 0.3,
          alignItems: "center",
          justifyContent: "center",
          shadowColor: "#6366f1",
          shadowOffset: { width: 0, height: 4 },
          shadowOpacity: 0.5,
          shadowRadius: 8,
          elevation: 5,
        }}
      >
        <Zap size={iconSize} color={iconColor} fill={iconColor} />
      </View>
      {showText && (
        <View className="ml-3">
          <ThemedText
            style={{ fontSize: textSize, lineHeight: textSize * 1.2 }}
            className="font-bold tracking-tighter text-white"
          >
            JZen<ThemedText className="text-indigo-400">AI</ThemedText>
          </ThemedText>
        </View>
      )}
    </View>
  );
};
