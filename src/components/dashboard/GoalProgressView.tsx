import React from "react";
import { View, TouchableOpacity, Alert } from "react-native";
import { ThemedText as Text } from "../ui/ThemedText";
import { GlassCard } from "../ui/GlassCard";
import { Goal } from "../../types";
import { Trash2 } from "lucide-react-native";
import { useStore } from "../../store/useStore";
import { getThemeColors } from "../../utils/theme";
import { useConfirmation } from "../../context/ConfirmationContext";

interface GoalProgressViewProps {
  goal: Goal;
  progress: number;
}

export const GoalProgressView: React.FC<GoalProgressViewProps> = ({
  goal,
  progress,
}) => {
  const { settings, deleteGoal } = useStore();
  const { confirm } = useConfirmation();
  const theme = getThemeColors(settings.accentColor);

  const handleDelete = () => {
    confirm({
      title: "Delete Goal?",
      message:
        "This will permanently remove this goal and all its tasks. This action cannot be undone.",
      confirmText: "Delete Goal",
      type: "danger",
      onConfirm: () => deleteGoal(goal.id),
    });
  };

  return (
    <GlassCard
      className="mb-6 p-4 rounded-2xl relative overflow-hidden"
      intensity={20}
    >
      <View className="flex-row justify-between items-start mb-4">
        <View className="flex-1 mr-4">
          <Text className="text-zen-text-secondary text-xs font-bold uppercase tracking-widest mb-1">
            Current Goal • {goal.scope}
          </Text>
          <Text className="text-white text-xl font-bold leading-tight">
            {goal.title}
          </Text>
        </View>
        <TouchableOpacity
          onPress={handleDelete}
          className="bg-rose-500/10 p-2 rounded-full border border-rose-500/20"
        >
          <Trash2 size={16} color="#f43f5e" />
        </TouchableOpacity>
      </View>
      <Text className="text-white text-xl font-medium mt-4 text-center px-4">
        {goal.title}
      </Text>
    </GlassCard>
  );
};
