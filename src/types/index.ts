export interface Subtask {
  id: string;
  title: string;
  isCompleted: boolean;
  plannedDate?: string; // ISO Date
}

export interface Task {
  id: string;
  title: string;
  subtasks: Subtask[];
  priority: "low" | "medium" | "high";
  tags: string[];
  deadline?: string;
  isCompleted: boolean;
}

export interface WeeklyGoal {
  id: string;
  title: string;
  tasks: Task[];
  startDate: string; // ISO Date of the monday
  endDate: string; // ISO Date of the sunday
  status: "active" | "completed" | "failed";
}

export type AIPersonality =
  | "james_clear"
  | "drill_sergeant"
  | "zen_monk"
  | "witty_assistant";

export interface UserSettings {
  personality: AIPersonality;
  accentColor: "indigo" | "rose" | "emerald" | "amber" | "teal";
  hasCompletedOnboarding: boolean;
}
