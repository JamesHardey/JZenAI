import React, { useState } from "react";
import { View, TextInput, TouchableOpacity, ScrollView } from "react-native";
import { ThemedText as Text } from "../ui/ThemedText";
import { AccentButton } from "../ui/AccentButton";
import { useStore } from "../../store/useStore";
import { getThemeColors } from "../../utils/theme";
import { Task, Subtask } from "../../types";
import { Plus, X } from "lucide-react-native";

interface AddTaskModalProps {
  onClose: () => void;
  goalId: string;
}

export const AddTaskModal: React.FC<AddTaskModalProps> = ({
  onClose,
  goalId,
}) => {
  const { addTask, settings } = useStore();
  const theme = getThemeColors(settings.accentColor);
  const [title, setTitle] = useState("");
  const [priority, setPriority] = useState<"low" | "medium" | "high">("medium");
  const [subtasks, setSubtasks] = useState<{ title: string }[]>([]);
  const [newSubtask, setNewSubtask] = useState("");

  const handleAddSubtask = () => {
    if (newSubtask.trim()) {
      setSubtasks([...subtasks, { title: newSubtask.trim() }]);
      setNewSubtask("");
    }
  };

  const removeSubtask = (index: number) => {
    setSubtasks(subtasks.filter((_, i) => i !== index));
  };

  const handleAdd = () => {
    if (!title.trim()) return;

    const newTask: Task = {
      id: Date.now().toString(),
      title: title.trim(),
      subtasks: subtasks.map((s, i) => ({
        id: Date.now().toString() + "-" + i,
        title: s.title,
        isCompleted: false,
      })),
      priority,
      tags: [],
      isCompleted: false,
    };

    addTask(goalId, newTask);
    onClose();
  };

  return (
    <View className="flex-1">
      <Text className="text-white text-xl font-bold mb-6 text-center">
        New Task
      </Text>

      <ScrollView showsVerticalScrollIndicator={false}>
        <Text className="text-zen-text-secondary text-xs uppercase font-bold mb-2">
          Title
        </Text>
        <TextInput
          className="bg-white/5 text-white p-4 rounded-xl mb-6 font-sans border border-zen-border"
          placeholder="What needs to be done?"
          placeholderTextColor="rgba(255,255,255,0.3)"
          value={title}
          onChangeText={setTitle}
          autoFocus
        />

        <Text className="text-zen-text-secondary text-xs uppercase font-bold mb-2">
          Priority
        </Text>
        <View className="flex-row justify-between mb-6">
          {["low", "medium", "high"].map((p) => (
            <TouchableOpacity
              key={p}
              onPress={() => setPriority(p as any)}
              className={`flex-1 items-center justify-center p-3 rounded-xl border mr-2 ${
                priority === p
                  ? "bg-white/10 border-white"
                  : "bg-white/5 border-zen-border"
              }`}
            >
              <Text
                className={`capitalize font-bold ${
                  priority === p ? "text-white" : "text-zen-text-secondary"
                }`}
              >
                {p}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <Text className="text-zen-text-secondary text-xs uppercase font-bold mb-2">
          Subtasks (Optional)
        </Text>
        <View className="flex-row mb-4">
          <TextInput
            className="flex-1 bg-white/5 text-white p-3 rounded-l-xl font-sans border-y border-l border-zen-border h-12"
            placeholder="Add subtask..."
            placeholderTextColor="rgba(255,255,255,0.3)"
            value={newSubtask}
            onChangeText={setNewSubtask}
            onSubmitEditing={handleAddSubtask}
          />
          <TouchableOpacity
            onPress={handleAddSubtask}
            className="bg-white/10 px-4 items-center justify-center rounded-r-xl border border-zen-border h-12"
          >
            <Plus size={20} color="white" />
          </TouchableOpacity>
        </View>

        {subtasks.length > 0 && (
          <View className="mb-6">
            {subtasks.map((s, index) => (
              <View
                key={index}
                className="flex-row items-center justify-between bg-white/5 p-3 rounded-xl mb-2 border border-zen-border"
              >
                <Text className="text-white flex-1 mr-2">{s.title}</Text>
                <TouchableOpacity onPress={() => removeSubtask(index)}>
                  <X size={16} color="rgba(255,255,255,0.5)" />
                </TouchableOpacity>
              </View>
            ))}
          </View>
        )}
      </ScrollView>

      <AccentButton title="Add Task" onPress={handleAdd} />
    </View>
  );
};
