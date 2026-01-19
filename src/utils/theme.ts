export const ACCENT_COLORS = {
  indigo: "#6366f1",
  rose: "#f43f5e",
  emerald: "#10b981",
  amber: "#f59e0b",
  teal: "#14b8a6",
};

export type AccentColor = keyof typeof ACCENT_COLORS;

export const getThemeColors = (color: AccentColor) => {
  switch (color) {
    case "rose":
      return {
        bg: "bg-accent-rose",
        text: "text-accent-rose",
        border: "border-accent-rose",
        hex: ACCENT_COLORS.rose,
      };
    case "emerald":
      return {
        bg: "bg-accent-emerald",
        text: "text-accent-emerald",
        border: "border-accent-emerald",
        hex: ACCENT_COLORS.emerald,
      };
    case "amber":
      return {
        bg: "bg-accent-amber",
        text: "text-accent-amber",
        border: "border-accent-amber",
        hex: ACCENT_COLORS.amber,
      };
    case "teal":
      return {
        bg: "bg-accent-teal",
        text: "text-accent-teal",
        border: "border-accent-teal",
        hex: ACCENT_COLORS.teal,
      };
    default:
      return {
        bg: "bg-accent-indigo",
        text: "text-accent-indigo",
        border: "border-accent-indigo",
        hex: ACCENT_COLORS.indigo,
      };
  }
};
