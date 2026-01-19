import React from "react";
import { View, TouchableOpacity } from "react-native";
import { ThemedText as Text } from "../ui/ThemedText";
import { Settings } from "lucide-react-native";
import { Logo } from "../ui/Logo";

interface DashboardHeaderProps {
  onSettingsPress: () => void;
  personality: string;
}

export const DashboardHeader: React.FC<DashboardHeaderProps> = ({
  onSettingsPress,
  personality,
}) => {
  const formattedDate = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
  });

  return (
    <View className="pt-4 pb-4 flex-row justify-between items-start">
      <View>
        <Text className="text-zen-text-muted uppercase text-xs font-bold tracking-widest mb-1">
          {formattedDate}
        </Text>
        <Logo size={42} showText />
      </View>
      <TouchableOpacity
        onPress={onSettingsPress}
        className="p-2 bg-white/10 rounded-full mt-1"
      >
        <Settings size={20} color="white" />
      </TouchableOpacity>
    </View>
  );
};
