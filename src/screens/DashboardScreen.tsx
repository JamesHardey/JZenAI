import React, { useState } from "react";
import {
  ScrollView,
  View,
  ActivityIndicator,
  Alert,
  KeyboardAvoidingView,
  Platform,
  TouchableOpacity,
} from "react-native";
import { ThemedText as Text } from "../components/ui/ThemedText";
import { ScreenLayout } from "../components/ui/ScreenLayout";
import { CoachingCard } from "../components/features/CoachingCard";
import { TaskItem } from "../components/features/TaskComponents";
import { SmartInputBar } from "../components/ui/SmartInputBar";
import { useStore } from "../store/useStore";
import { aiService } from "../services/aiService";
import { GlassCard } from "../components/ui/GlassCard";
import { ModalSheet } from "../components/ui/ModalSheet";
import { SettingsScreen } from "./SettingsScreen";
import { DashboardHeader } from "../components/dashboard/DashboardHeader";
import { GoalProgressView } from "../components/dashboard/GoalProgressView";
import { EmptyGoalView } from "../components/dashboard/EmptyGoalView";

import { AddGoalModal } from "../components/features/AddGoalModal";
import { AddTaskModal } from "../components/features/AddTaskModal";
import { TabFilter } from "../components/ui/TabFilter";

import { useToast } from "../context/ToastContext";

export const DashboardScreen = () => {
  const { goals, calculateProgress, addGoal, settings } = useStore();
  const [isProcessing, setIsProcessing] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [showAddModal, setShowAddModal] = useState(false);
  const [showAddTaskModal, setShowAddTaskModal] = useState(false);
  const [scope, setScope] = useState<"daily" | "weekly" | "monthly">("daily");

  const { showToast } = useToast();

  const activeGoal = goals.find(
    (g) =>
      g.status === "active" &&
      (g.scope === scope || (!g.scope && scope === "weekly")), // fallback for old data
  );

  const progress = activeGoal ? calculateProgress(activeGoal.id) : 0;

  const handleSmartInput = async (text: string) => {
    setIsProcessing(true);
    try {
      const today = new Date().toISOString();
      const newGoal = await aiService.parseInput(text, today);
      if (newGoal) {
        // Fix: Ensure scope matches current view or AI inferred scope
        if (newGoal.scope !== scope) {
          showToast(
            `Created ${newGoal.scope} goal from your request.`,
            "success",
          );
          setScope(newGoal.scope);
        } else {
          showToast("Goal created successfully!", "success");
        }
        addGoal(newGoal);
      }
    } catch (error) {
      showToast("Could not parse your request. Please try again.", "error");
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <ScreenLayout className="px-4">
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "padding"}
        className="flex-1"
        keyboardVerticalOffset={Platform.OS === "ios" ? 10 : 0}
      >
        <DashboardHeader
          onSettingsPress={() => setShowSettings(true)}
          personality={settings.personality}
        />

        <View className="mt-4">
          <TabFilter
            tabs={["Daily", "Weekly", "Monthly"]}
            activeTab={scope.charAt(0).toUpperCase() + scope.slice(1)}
            onTabChange={(t) => setScope(t.toLowerCase() as any)}
          />
        </View>

        <ScrollView
          contentContainerStyle={{ paddingBottom: 20 }}
          showsVerticalScrollIndicator={false}
          className="flex-1"
        >
          {!activeGoal ? (
            <EmptyGoalView />
          ) : (
            <>
              <GoalProgressView goal={activeGoal} progress={progress} />

              <CoachingCard />

              <View className="mb-4">
                <Text className="text-zen-text-muted uppercase text-xs font-bold tracking-widest mb-4">
                  Your Tasks
                </Text>
                {activeGoal.tasks.map((task) => (
                  <TaskItem key={task.id} task={task} goalId={activeGoal.id} />
                ))}

                <TouchableOpacity
                  onPress={() => setShowAddTaskModal(true)}
                  className="mt-2 py-3 bg-white/5 rounded-xl border border-zen-border border-dashed items-center justify-center active:bg-white/10"
                >
                  <Text className="text-zen-text-secondary text-sm font-bold">
                    + Add New Task
                  </Text>
                </TouchableOpacity>
              </View>
            </>
          )}
        </ScrollView>

        <View className="py-2">
          <SmartInputBar
            onSubmit={handleSmartInput}
            isProcessing={isProcessing}
            onAddPress={() => setShowAddModal(true)}
          />
        </View>
      </KeyboardAvoidingView>

      {isProcessing && (
        <View className="absolute inset-0 bg-black/60 items-center justify-center z-50">
          <GlassCard className="p-8 items-center">
            <ActivityIndicator size="large" color="#6366f1" />
            <Text className="text-white mt-4 font-bold">
              Constructing Plan...
            </Text>
            <Text className="text-zen-text-muted text-xs mt-2">
              Asking the AI Coach
            </Text>
          </GlassCard>
        </View>
      )}

      <ModalSheet
        visible={showSettings}
        onClose={() => setShowSettings(false)}
        title="Settings"
      >
        <SettingsScreen onClose={() => setShowSettings(false)} />
      </ModalSheet>

      <ModalSheet
        visible={showAddModal}
        onClose={() => setShowAddModal(false)}
        title="Manual Entry"
        height={500}
      >
        <AddGoalModal
          onClose={() => setShowAddModal(false)}
          defaultScope={scope}
        />
      </ModalSheet>

      <ModalSheet
        visible={showAddTaskModal}
        onClose={() => setShowAddTaskModal(false)}
        title="New Task"
        height={450}
      >
        {activeGoal && (
          <AddTaskModal
            onClose={() => setShowAddTaskModal(false)}
            goalId={activeGoal.id}
          />
        )}
      </ModalSheet>
    </ScreenLayout>
  );
};
