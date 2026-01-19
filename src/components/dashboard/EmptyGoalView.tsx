import React from "react";
import { View } from "react-native";
import { ThemedText as Text } from "../ui/ThemedText";
import { GlassCard } from "../ui/GlassCard";

export const EmptyGoalView: React.FC = () => {
  return (
    <View className="items-center justify-center py-20">
      <GlassCard className="p-6 items-center w-full">
        <Text className="text-white text-xl font-bold mb-2">
          No Active Goal
        </Text>
        <Text className="text-zen-text-secondary text-center">
          Use the magic bar below to define your weekly goal using AI.
        </Text>
      </GlassCard>
    </View>
  );
};
