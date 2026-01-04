import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import AsyncStorage from "@react-native-async-storage/async-storage";
import {
  WeeklyGoal,
  UserSettings,
  Task,
  Subtask,
  AIPersonality,
} from "../types";

interface AppState {
  weeklyGoals: WeeklyGoal[];
  settings: UserSettings;
  activeGoalId: string | null;

  // Actions
  addWeeklyGoal: (goal: WeeklyGoal) => void;
  updateWeeklyGoal: (id: string, goal: Partial<WeeklyGoal>) => void;
  setSettings: (settings: Partial<UserSettings>) => void;
  toggleSubtask: (goalId: string, taskId: string, subtaskId: string) => void;
  toggleTask: (goalId: string, taskId: string) => void;
  calculateWeeklyProgress: (goalId: string) => number;
}

export const useStore = create<AppState>()(
  persist(
    (set, get) => ({
      weeklyGoals: [],
      activeGoalId: null,
      settings: {
        personality: "james_clear",
        accentColor: "indigo",
        hasCompletedOnboarding: false,
      },

      addWeeklyGoal: (goal) =>
        set((state) => ({
          weeklyGoals: [...state.weeklyGoals, goal],
          activeGoalId: goal.id,
        })),

      updateWeeklyGoal: (id, updates) =>
        set((state) => ({
          weeklyGoals: state.weeklyGoals.map((g) =>
            g.id === id ? { ...g, ...updates } : g
          ),
        })),

      setSettings: (newSettings) =>
        set((state) => ({
          settings: { ...state.settings, ...newSettings },
        })),

      toggleSubtask: (goalId, taskId, subtaskId) =>
        set((state) => {
          const goals = state.weeklyGoals.map((goal) => {
            if (goal.id !== goalId) return goal;

            const tasks = goal.tasks.map((task) => {
              if (task.id !== taskId) return task;

              const subtasks = task.subtasks.map((sub) =>
                sub.id === subtaskId
                  ? { ...sub, isCompleted: !sub.isCompleted }
                  : sub
              );

              return { ...task, subtasks };
            });

            return { ...goal, tasks };
          });

          return { weeklyGoals: goals };
        }),

      toggleTask: (goalId, taskId) =>
        set((state) => {
          // Logic: if task is toggled, maybe toggle all subtasks?
          // For now, let's just toggle the task completion status.
          // Or if strictly driven by subtasks, task completion reflects subtasks.
          // The prompt says "Weekly progress is derived strictly from subtask completion".
          // It doesn't explicitly say Task completion is derived, but usually it is.
          // Let's implement explicit toggle for now.
          return {
            weeklyGoals: state.weeklyGoals.map((g) =>
              g.id === goalId
                ? {
                    ...g,
                    tasks: g.tasks.map((t) =>
                      t.id === taskId
                        ? { ...t, isCompleted: !t.isCompleted }
                        : t
                    ),
                  }
                : g
            ),
          };
        }),

      calculateWeeklyProgress: (goalId) => {
        const goal = get().weeklyGoals.find((g) => g.id === goalId);
        if (!goal) return 0;

        let totalSubtasks = 0;
        let completedSubtasks = 0;

        goal.tasks.forEach((task) => {
          totalSubtasks += task.subtasks.length;
          completedSubtasks += task.subtasks.filter(
            (s) => s.isCompleted
          ).length;
        });

        if (totalSubtasks === 0) return 0;
        return (completedSubtasks / totalSubtasks) * 100;
      },
    }),
    {
      name: "zenai-storage",
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);
