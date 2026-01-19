import React from "react";
import { View, TouchableOpacity } from "react-native";
import { ThemedText as Text } from "../ui/ThemedText";
import { Check, ChevronDown, ChevronUp, Trash2 } from "lucide-react-native";
import { GlassCard } from "../ui/GlassCard";
import { Subtask, Task } from "../../types";
import { useStore } from "../../store/useStore";
import Animated, { FadeIn, FadeOut, Layout } from "react-native-reanimated";

interface SubtaskItemProps {
  subtask: Subtask;
  onToggle: () => void;
  accentColor: string;
}

export const SubtaskItem: React.FC<SubtaskItemProps> = ({
  subtask,
  onToggle,
  accentColor,
}) => {
  return (
    <TouchableOpacity
      onPress={onToggle}
      className="flex-row items-center py-2 ml-2"
    >
      <View
        className={`w-5 h-5 rounded-full items-center justify-center border ${
          subtask.isCompleted ? "border-transparent" : "border-zen-text-muted"
        }`}
      >
        {subtask.isCompleted && <Check size={16} color={accentColor} />}
      </View>
      <Text
        className={`ml-3 text-sm flex-1 ${
          subtask.isCompleted
            ? "text-zen-text-muted line-through"
            : "text-zen-text-secondary"
        }`}
      >
        {subtask.title}
      </Text>
    </TouchableOpacity>
  );
};

interface TaskItemProps {
  task: Task;
  goalId: string;
}

import { getThemeColors } from "../../utils/theme";

import { useConfirmation } from "../../context/ConfirmationContext";

export const TaskItem: React.FC<TaskItemProps> = ({ task, goalId }) => {
  const { toggleSubtask, settings } = useStore();
  const { confirm } = useConfirmation();
  const [expanded, setExpanded] = React.useState(true);

  const accent = getThemeColors(settings.accentColor).hex;

  const handleToggleSubtask = (subtaskId: string) => {
    toggleSubtask(goalId, task.id, subtaskId);
  };

  const handleDelete = () => {
    confirm({
      title: "Delete Task?",
      message: "Are you sure you want to delete this task?",
      confirmText: "Delete",
      type: "danger",
      onConfirm: () => useStore.getState().deleteTask(goalId, task.id),
    });
  };

  const completedCount = task.subtasks.filter((s) => s.isCompleted).length;
  const progress =
    task.subtasks.length > 0 ? completedCount / task.subtasks.length : 0;

  return (
    <Animated.View
      layout={Layout.springify()}
      entering={FadeIn}
      exiting={FadeOut}
      className="mb-4"
    >
      <GlassCard className="rounded-xl" contentClassName="p-0">
        <TouchableOpacity
          onPress={() => setExpanded(!expanded)}
          className="flex-row items-center justify-between p-4 bg-white/5"
        >
          <View className="flex-row items-center flex-1">
            <View
              className={`w-1 h-10 rounded-full mr-4 ${
                progress === 1 ? "bg-zen-text-muted" : ""
              }`}
              style={{ backgroundColor: progress === 1 ? undefined : accent }}
            />
            <View className="flex-1">
              <Text
                className={`text-lg font-bold ${
                  progress === 1
                    ? "text-zen-text-muted line-through"
                    : "text-white"
                }`}
              >
                {task.title}
              </Text>
              <Text className="text-xs text-zen-text-muted">
                {completedCount}/{task.subtasks.length} subtasks
              </Text>
            </View>
          </View>
          <View className="flex-row items-center">
            {expanded ? (
              <ChevronUp color="rgba(255,255,255,0.5)" />
            ) : (
              <ChevronDown color="rgba(255,255,255,0.5)" />
            )}
          </View>
        </TouchableOpacity>

        <View className="flex-row justify-between items-center px-4 pb-4">
          <TouchableOpacity
            onPress={handleDelete}
            className="flex-row items-center opacity-50 active:opacity-100 p-2"
          >
            <Trash2 size={18} color="#ef4444" />
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => {
              import("../../services/notificationService").then((m) =>
                m.notificationService.scheduleNotification(
                  "Reminder: " + task.title,
                  "Have you worked on your subtasks?",
                  5,
                ),
              );
            }}
          >
            <View className="bg-white/10 p-2 rounded-full">
              <Text className="text-white text-xs">Remind Me (5s)</Text>
            </View>
          </TouchableOpacity>
        </View>

        {expanded && (
          <View className="p-4 pt-0">
            {task.subtasks.map((subtask) => (
              <SubtaskItem
                key={subtask.id}
                subtask={subtask}
                onToggle={() => handleToggleSubtask(subtask.id)}
                accentColor={accent}
              />
            ))}
          </View>
        )}
      </GlassCard>
    </Animated.View>
  );
};
