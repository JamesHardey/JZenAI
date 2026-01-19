import React, { useEffect, useState } from "react";
import { View, ActivityIndicator, TouchableOpacity } from "react-native";
import { useToast } from "../../context/ToastContext";
import { ThemedText as Text } from "../ui/ThemedText";
import { GlassCard } from "../ui/GlassCard";
import { aiService } from "../../services/aiService";
import { useStore } from "../../store/useStore";
import { RefreshCw, Zap } from "lucide-react-native";
import Animated, { FadeIn, FadeOut } from "react-native-reanimated";
import { getThemeColors } from "../../utils/theme";

export const CoachingCard = () => {
  const {
    calculateProgress,
    activeGoalId,
    goals,
    settings,
    coachingCache,
    updateCoachingCache,
  } = useStore();
  const theme = getThemeColors(settings.accentColor);
  const { showToast } = useToast();

  const [advice, setAdvice] = useState<{
    message: string;
    actionItem?: string;
  } | null>(null);
  const [loading, setLoading] = useState(false);

  const fetchAdvice = async () => {
    if (!activeGoalId) return;

    // Check Cache
    const todayKey = new Date().toISOString().split("T")[0];
    if (coachingCache[todayKey]) {
      setAdvice(coachingCache[todayKey]);
      return;
    }

    setLoading(true);
    const progress = calculateProgress(activeGoalId);
    const goal = goals.find((g) => g.id === activeGoalId);

    try {
      const result = await aiService.getCoaching(
        {
          progress,
          totalTasks: goal?.tasks.length || 0,
          completedTasks: goal?.tasks.filter((t) =>
            t.subtasks?.every((s) => s.isCompleted),
          ).length, // Approximate
          daysLeft: 7 - new Date().getDay(), // Rough approx
        },
        settings.personality,
      );
      setAdvice(result);
      if (result) {
        updateCoachingCache(todayKey, result);
      }
    } catch (e) {
      console.error(e);
      showToast("Unable to analyze progress.", "error");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (activeGoalId) fetchAdvice();
  }, [activeGoalId]);

  if (!activeGoalId) return null;

  return (
    <Animated.View entering={FadeIn} exiting={FadeOut} className="mb-6">
      <GlassCard
        className="rounded-xl relative overflow-hidden"
        contentClassName="p-4"
      >
        <View className="flex-row justify-between items-start mb-2">
          <View className="flex-row items-center">
            <Zap size={18} color={theme.hex} className="mr-2" />
            <Text
              className={`${theme.text} font-bold uppercase text-xs tracking-wider`}
            >
              AI Coach
            </Text>
          </View>
          <TouchableOpacity onPress={fetchAdvice} disabled={loading}>
            {loading ? (
              <ActivityIndicator size="small" color="#ffffff" />
            ) : (
              <RefreshCw size={16} color="rgba(255,255,255,0.5)" />
            )}
          </TouchableOpacity>
        </View>

        {advice ? (
          <>
            <Text className="text-white text-base leading-6 italic font-medium">
              "{advice.message}"
            </Text>
            {advice.actionItem && (
              <View className="mt-3 bg-white/5 p-3 rounded-lg border border-zen-border">
                <Text className="text-zen-text-secondary text-sm font-bold">
                  Try this:{" "}
                  <Text className="font-normal">{advice.actionItem}</Text>
                </Text>
              </View>
            )}
          </>
        ) : (
          <Text className="text-zen-text-muted text-sm">
            Analyzing your progress...
          </Text>
        )}
      </GlassCard>
    </Animated.View>
  );
};
