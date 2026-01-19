import React from "react";
import { View, TouchableOpacity, ScrollView } from "react-native";
import { ThemedText as Text } from "./ThemedText";
import { GlassCard } from "./GlassCard";

interface TabFilterProps {
  tabs: string[];
  activeTab: string;
  onTabChange: (tab: string) => void;
}

export const TabFilter: React.FC<TabFilterProps> = ({
  tabs,
  activeTab,
  onTabChange,
}) => {
  return (
    <View className="mb-4">
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: 4 }}
      >
        {tabs.map((tab) => (
          <TouchableOpacity
            key={tab}
            onPress={() => onTabChange(tab)}
            className="mr-3"
          >
            <GlassCard
              className={`rounded-full border ${
                activeTab === tab
                  ? "border-accent-indigo bg-accent-indigo/20"
                  : "border-zen-border"
              }`}
              contentClassName="px-4 py-2"
              intensity={activeTab === tab ? 40 : 10}
            >
              <Text
                className={`${
                  activeTab === tab
                    ? "text-white font-bold"
                    : "text-zen-text-secondary"
                }`}
              >
                {tab}
              </Text>
            </GlassCard>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
};
