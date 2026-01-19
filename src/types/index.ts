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

export interface Goal {
  id: string;
  title: string;
  tasks: Task[];
  startDate: string; // ISO Date
  endDate: string; // ISO Date
  status: "active" | "completed" | "failed";
  scope: "daily" | "weekly" | "monthly";
  type: "ai" | "manual";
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
  apiKey?: string;
}

export interface CoachingAdvice {
  message: string;
  actionItem?: string;
}
