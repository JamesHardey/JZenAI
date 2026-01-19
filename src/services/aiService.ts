import { GoogleGenerativeAI } from "@google/generative-ai";
import { Goal } from "../types";
import { useStore } from "../store/useStore";

const getGenAI = () => {
  const apiKey =
    useStore.getState().settings.apiKey ||
    process.env.EXPO_PUBLIC_GEMINI_API_KEY;

  if (!apiKey || apiKey === "YOUR_API_KEY" || apiKey.trim() === "") {
    throw new Error("Invalid API Key. Please configure it in Settings.");
  }

  return new GoogleGenerativeAI(apiKey);
};

const PARSE_MODEL_NAME = "gemini-2.0-flash";
const COACH_MODEL_NAME = "gemini-2.0-flash";

// Schemas (as text or specific generic schema objects if SDK supports it)
// For now, prompt engineering with JSON response is reliable.

export const aiService = {
  async parseInput(input: string, contextDate: string): Promise<Goal | null> {
    try {
      const genAI = getGenAI();
      const model = genAI.getGenerativeModel({
        model: PARSE_MODEL_NAME,
        generationConfig: { responseMimeType: "application/json" },
      });

      const prompt = `
        You are an expert productivity assistant using JZenAI.
        Analyze the user's request: "${input}".
        Context Date: ${contextDate} (ISO).

        Create a structured Goal JSON object.
        rules:
        1. Infer the scope: "daily", "weekly", or "monthly". Default to "weekly" if vague.
        2. "daily" goals should have startDate = endDate = contextDate (or inferred date).
        3. "weekly" goals should span the current week of contextDate.
        4. Generate 3-5 subtasks (if weekly) or 1-3 tasks (if daily).
        
        Output format:
        {
          "title": "Brief Goal Title",
          "scope": "daily" | "weekly" | "monthly",
          "startDate": "YYYY-MM-DD",
          "endDate": "YYYY-MM-DD",
          "tasks": [
            {
              "id": "uuid-like-string",
              "title": "Task Title",
              "priority": "high" | "medium" | "low",
              "tags": ["tag1"],
              "subtasks": [
                { "id": "uuid", "title": "step 1", "isCompleted": false }
              ]
            }
          ]
        }
        RETURN ONLY JSON.
      `;

      const result = await model.generateContent(prompt);
      const response = result.response;
      const text = response.text();

      // Clean markdown if present
      const jsonStr = text
        .replace(/```json/g, "")
        .replace(/```/g, "")
        .trim();
      const data = JSON.parse(jsonStr);

      return {
        id: Date.now().toString(),
        title: data.title,
        tasks: data.tasks.map((t: any) => ({
          ...t,
          id: t.id || Math.random().toString(),
          isCompleted: false,
          subtasks:
            t.subtasks?.map((s: any) => ({
              ...s,
              id: s.id || Math.random().toString(),
              isCompleted: false,
            })) || [],
        })),
        startDate: data.startDate || contextDate,
        endDate: data.endDate || contextDate,
        status: "active",
        scope: data.scope || "weekly",
        type: "ai",
      };
    } catch (error) {
      console.error("AI Parse Error", error);
      throw error;
    }
  },

  async getCoaching(
    context: any,
    personality: string,
  ): Promise<{ message: string; actionItem?: string }> {
    const genAI = getGenAI();
    const model = genAI.getGenerativeModel({
      model: COACH_MODEL_NAME,
      generationConfig: { responseMimeType: "application/json" },
    });

    // Construct prompt based on personality
    let systemPrompt = "You are a productivity coach.";
    if (personality === "james_clear")
      systemPrompt +=
        " Speak like James Clear (Atomic Habits). Focus on systems and small improvements.";
    if (personality === "drill_sergeant")
      systemPrompt += " Be strict, demanding, and no-nonsense.";
    if (personality === "zen_monk")
      systemPrompt += " Be calm, mindful, and focus on presence and flow.";
    if (personality === "witty_assistant")
      systemPrompt += " Be helpful but humorous and slightly sarcastic.";

    const prompt = `
      ${systemPrompt}
      Context: ${JSON.stringify(context)}
      
      Analyze the weekly goal progress and provide short advice.
      Return JSON: { "message": "...", "actionItem": "Optional short actionable step" }
    `;

    try {
      const result = await model.generateContent(prompt);
      return JSON.parse(result.response.text());
    } catch (error) {
      console.error("Coaching Error", error);
      return { message: "Keep pushing forward!" };
    }
  },
};
