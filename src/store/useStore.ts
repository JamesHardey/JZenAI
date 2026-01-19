import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Goal, UserSettings, Task, Subtask, AIPersonality } from "../types";

interface AppState {
  goals: Goal[]; // Changed from weeklyGoals: WeeklyGoal[]
  settings: UserSettings;
  activeGoalId: string | null;

  // Actions
  addGoal: (goal: Goal) => void; // Changed from addWeeklyGoal: (goal: WeeklyGoal) => void;
  updateGoal: (id: string, goal: Partial<Goal>) => void; // Changed from updateWeeklyGoal: (id: string, goal: Partial<WeeklyGoal>) => void;
  addTask: (goalId: string, task: Task) => void;
  deleteTask: (goalId: string, taskId: string) => void;
  deleteGoal: (goalId: string) => void;
  setSettings: (settings: Partial<UserSettings>) => void;
  toggleSubtask: (goalId: string, taskId: string, subtaskId: string) => void;
  toggleTask: (goalId: string, taskId: string) => void;
  calculateProgress: (goalId: string) => number; // Changed from calculateWeeklyProgress: (goalId: string) => number;

  // Cache
  coachingCache: Record<string, { message: string; actionItem?: string }>;
  updateCoachingCache: (
    dateKey: string,
    advice: { message: string; actionItem?: string },
  ) => void;
}

export const useStore = create<AppState>()(
  persist(
    (set, get) => ({
      goals: [], // Changed from weeklyGoals: []
      activeGoalId: null,
      settings: {
        personality: "james_clear",
        accentColor: "indigo",
        hasCompletedOnboarding: false,
        apiKey: "",
      },
      coachingCache: {},

      updateCoachingCache: (dateKey, advice) =>
        set((state) => ({
          coachingCache: { ...state.coachingCache, [dateKey]: advice },
        })),

      addGoal: (
        goal, // Changed from addWeeklyGoal: (goal) =>
      ) =>
        set((state) => ({
          goals: [...state.goals, goal], // Changed from weeklyGoals: [...state.weeklyGoals, goal]
          activeGoalId: goal.id,
        })),

      updateGoal: (
        id,
        updates, // Changed from updateWeeklyGoal: (id, updates) =>
      ) =>
        set((state) => ({
          goals: state.goals.map(
            (
              g, // Changed from weeklyGoals: state.weeklyGoals.map((g) =>
            ) => (g.id === id ? { ...g, ...updates } : g),
          ),
        })),

      addTask: (goalId, task) =>
        set((state) => ({
          goals: state.goals.map((g) =>
            g.id === goalId ? { ...g, tasks: [...g.tasks, task] } : g,
          ),
        })),

      deleteTask: (goalId, taskId) =>
        set((state) => ({
          goals: state.goals.map((g) =>
            g.id === goalId
              ? { ...g, tasks: g.tasks.filter((t) => t.id !== taskId) }
              : g,
          ),
        })),

      deleteGoal: (goalId) =>
        set((state) => ({
          goals: state.goals.filter((g) => g.id !== goalId),
          activeGoalId:
            state.activeGoalId === goalId ? null : state.activeGoalId,
        })),

      setSettings: (newSettings) =>
        set((state) => ({
          settings: { ...state.settings, ...newSettings },
        })),

      toggleSubtask: (goalId, taskId, subtaskId) =>
        set((state) => {
          const goals = state.goals.map((goal) => {
            // Changed from const goals = state.weeklyGoals.map((goal) =>
            if (goal.id !== goalId) return goal;

            const tasks = goal.tasks.map((task) => {
              if (task.id !== taskId) return task;

              const subtasks = task.subtasks.map((sub) =>
                sub.id === subtaskId
                  ? { ...sub, isCompleted: !sub.isCompleted }
                  : sub,
              );

              return { ...task, subtasks };
            });

            return { ...goal, tasks };
          });

          return { goals }; // Changed from return { weeklyGoals: goals };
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
            goals: state.goals.map(
              (
                g, // Changed from weeklyGoals: state.weeklyGoals.map((g) =>
              ) =>
                g.id === goalId
                  ? {
                      ...g,
                      tasks: g.tasks.map((t) =>
                        t.id === taskId
                          ? { ...t, isCompleted: !t.isCompleted }
                          : t,
                      ),
                    }
                  : g,
            ),
          };
        }),

      calculateProgress: (goalId) => {
        // Changed from calculateWeeklyProgress: (goalId) => {
        const goal = get().goals.find((g) => g.id === goalId); // Changed from const goal = get().weeklyGoals.find((g) => g.id === goalId);
        if (!goal) return 0;

        let totalSubtasks = 0;
        let completedSubtasks = 0;

        goal.tasks.forEach((task) => {
          totalSubtasks += task.subtasks.length;
          completedSubtasks += task.subtasks.filter(
            (s) => s.isCompleted,
          ).length;
        });

        if (totalSubtasks === 0) return 0;
        return (completedSubtasks / totalSubtasks) * 100;
      },
    }),
    {
      name: "zenai-storage-v2", // Changed from zenai-storage
      storage: createJSONStorage(() => AsyncStorage),
    },
  ),
);
