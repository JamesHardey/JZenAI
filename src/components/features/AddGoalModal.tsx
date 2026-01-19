import React, { useState } from "react";
import { View, TextInput, TouchableOpacity } from "react-native";
import { ThemedText as Text } from "../ui/ThemedText";
import { AccentButton } from "../ui/AccentButton";
import { useStore } from "../../store/useStore";
import { getThemeColors } from "../../utils/theme";
import { Check } from "lucide-react-native";
import { Goal } from "../../types";

interface AddGoalModalProps {
  onClose: () => void;
  defaultScope?: "daily" | "weekly" | "monthly";
}

export const AddGoalModal: React.FC<AddGoalModalProps> = ({
  onClose,
  defaultScope = "daily",
}) => {
  const { addGoal, settings } = useStore();
  const theme = getThemeColors(settings.accentColor);
  const [title, setTitle] = useState("");
  const [scope, setScope] = useState<"daily" | "weekly" | "monthly">(
    defaultScope,
  );

  const handleAdd = () => {
    if (!title.trim()) return;

    const today = new Date().toISOString();

    // Determine dates based on scope
    let startDate = today;
    let endDate = today;

    if (scope === "weekly") {
      // Logic to find current week start/end?
      // For simplified MVP, just use today as start.
      const d = new Date();
      d.setDate(d.getDate() + 6);
      endDate = d.toISOString();
    } else if (scope === "monthly") {
      const d = new Date();
      d.setMonth(d.getMonth() + 1);
      endDate = d.toISOString();
    }

    const newGoal: Goal = {
      id: Date.now().toString(),
      title: title.trim(),
      tasks: [], // Empty tasks initially
      startDate,
      endDate,
      status: "active",
      scope,
      type: "manual",
    };

    addGoal(newGoal);
    onClose();
  };

  return (
    <View className="flex-1">
      <Text className="text-white text-xl font-bold mb-6 text-center">
        New Goal
      </Text>

      <Text className="text-zen-text-secondary text-xs uppercase font-bold mb-2">
        Title
      </Text>
      <TextInput
        className="bg-white/5 text-white p-4 rounded-xl mb-6 font-sans border border-zen-border"
        placeholder="What do you want to achieve?"
        placeholderTextColor="rgba(255,255,255,0.3)"
        value={title}
        onChangeText={setTitle}
        autoFocus
      />

      <Text className="text-zen-text-secondary text-xs uppercase font-bold mb-2">
        Scope
      </Text>
      <View className="flex-row justify-between mb-8">
        {["daily", "weekly", "monthly"].map((s) => (
          <TouchableOpacity
            key={s}
            onPress={() => setScope(s as any)}
            className={`flex-1 items-center justify-center p-3 rounded-xl border mr-2 ${
              scope === s
                ? "bg-accent-indigo/20 border-accent-indigo"
                : "bg-white/5 border-zen-border"
            }`}
            style={
              scope === s
                ? {
                    // backgroundColor: theme.bg.replace("bg-", "") + "/20", // hacky class parser?
                    // Better to use inline style for border/bg if dynamic
                    borderColor: theme.hex,
                    backgroundColor: theme.hex + "33",
                  }
                : {}
            }
          >
            <Text
              className={`capitalize font-bold ${
                scope === s ? "text-white" : "text-zen-text-secondary"
              }`}
            >
              {s}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <AccentButton title="Create Goal" onPress={handleAdd} />
    </View>
  );
};
