import { act, renderHook } from "@testing-library/react-native";
import { useStore } from "../useStore";

// Mocks
jest.mock("@react-native-async-storage/async-storage", () =>
  require("@react-native-async-storage/async-storage/jest/async-storage-mock")
);

describe("Weekly Goal Logic", () => {
  beforeEach(() => {
    // Clear store
    const { result } = renderHook(() => useStore());
    act(() => {
      useStore.setState({ weeklyGoals: [], activeGoalId: null });
    });
  });

  it("calculates progress correctly based on subtasks", () => {
    const { result } = renderHook(() => useStore());

    // 1. Add Goal
    const goalId = "goal-1";
    const taskId = "task-1";
    const subtask1 = { id: "s1", title: "Sub 1", isCompleted: false };
    const subtask2 = { id: "s2", title: "Sub 2", isCompleted: false };

    const goal = {
      id: goalId,
      title: "Test Goal",
      startDate: "",
      endDate: "",
      status: "active" as const,
      tasks: [
        {
          id: taskId,
          title: "Test Task",
          priority: "high" as const,
          tags: [],
          isCompleted: false,
          subtasks: [subtask1, subtask2],
        },
      ],
    };

    act(() => {
      result.current.addWeeklyGoal(goal);
    });

    expect(result.current.calculateWeeklyProgress(goalId)).toBe(0);

    // 2. Complete one subtask
    act(() => {
      result.current.toggleSubtask(goalId, taskId, "s1");
    });

    // (1 / 2) * 100 = 50%
    expect(result.current.calculateWeeklyProgress(goalId)).toBe(50);

    // 3. Complete second subtask
    act(() => {
      result.current.toggleSubtask(goalId, taskId, "s2");
    });

    // (2 / 2) * 100 = 100%
    expect(result.current.calculateWeeklyProgress(goalId)).toBe(100);

    // 4. Uncheck one
    act(() => {
      result.current.toggleSubtask(goalId, taskId, "s1");
    });

    expect(result.current.calculateWeeklyProgress(goalId)).toBe(50);
  });
});
