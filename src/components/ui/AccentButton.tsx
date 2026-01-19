import React from "react";
import { Pressable, PressableProps, View } from "react-native";
import { ThemedText as Text } from "./ThemedText";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from "react-native-reanimated";
import { useStore } from "../../store/useStore";

interface AccentButtonProps extends PressableProps {
  title: string;
  onPress: () => void;
  variant?: "primary" | "secondary" | "outline";
  icon?: React.ReactNode;
}

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

export const AccentButton: React.FC<AccentButtonProps> = ({
  title,
  onPress,
  variant = "primary",
  icon,
  style,
  ...props
}) => {
  const scale = useSharedValue(1);
  const { settings } = useStore();
  const activeColor = settings.accentColor;

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const handlePressIn = () => {
    scale.value = withSpring(0.96);
  };

  const handlePressOut = () => {
    scale.value = withSpring(1);
  };

  const getBackgroundColor = () => {
    if (variant === "outline") return "transparent";
    if (variant === "secondary") return "rgba(255,255,255,0.1)";

    switch (activeColor) {
      case "rose":
        return "bg-accent-rose";
      case "emerald":
        return "bg-accent-emerald";
      case "amber":
        return "bg-accent-amber";
      case "teal":
        return "bg-accent-teal";
      default:
        return "bg-accent-indigo";
    }
  };

  const getTextColor = () => {
    if (variant === "outline") {
      switch (activeColor) {
        case "rose":
          return "text-accent-rose";
        case "emerald":
          return "text-accent-emerald";
        case "amber":
          return "text-accent-amber";
        case "teal":
          return "text-accent-teal";
        default:
          return "text-accent-indigo";
      }
    }
    return "text-white";
  };

  const bgClass = getBackgroundColor();
  const textClass = getTextColor();
  const borderClass = variant === "outline" ? "border border-zen-border" : "";

  return (
    <AnimatedPressable
      onPress={onPress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      className={`rounded-xl px-6 py-4 flex-row items-center justify-center ${bgClass} ${borderClass}`}
      style={[style, animatedStyle]}
      {...props}
    >
      {icon && <View className="mr-2">{icon}</View>}
      <Text className={`font-bold text-base ${textClass}`}>{title}</Text>
    </AnimatedPressable>
  );
};
