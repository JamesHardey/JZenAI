import React, { useEffect } from "react";
import {
  View,
  Modal,
  TouchableWithoutFeedback,
  StyleSheet,
  Dimensions,
  ViewStyle,
} from "react-native";
import { ThemedText as Text } from "./ThemedText";
import { GlassCard } from "./GlassCard";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withTiming,
  runOnJS,
} from "react-native-reanimated";
import { BlurView } from "expo-blur";

interface ModalSheetProps {
  visible: boolean;
  onClose: () => void;
  children: React.ReactNode;
  title?: string;
  height?: number; // Percent or fixed
  contentClassName?: string;
  intensity?: number;
  showHandle?: boolean;
}

const { height: SCREEN_HEIGHT } = Dimensions.get("window");

export const ModalSheet: React.FC<ModalSheetProps> = ({
  visible,
  onClose,
  children,
  title,
  height = SCREEN_HEIGHT * 0.6,
  contentClassName = "p-6 bg-black",
  intensity = 50,
  showHandle = true,
}) => {
  const translateY = useSharedValue(SCREEN_HEIGHT);
  const opacity = useSharedValue(0);

  useEffect(() => {
    if (visible) {
      translateY.value = withSpring(0, {
        damping: 50,
        stiffness: 300,
        mass: 1,
      });
      opacity.value = withTiming(1, { duration: 300 });
    } else {
      translateY.value = withTiming(SCREEN_HEIGHT, { duration: 300 });
      opacity.value = withTiming(0, { duration: 250 });
    }
  }, [visible]);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: translateY.value }],
  }));

  const backdropStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
  }));

  if (!visible && opacity.value === 0) return null;

  return (
    <Modal
      transparent
      visible={visible}
      onRequestClose={onClose}
      animationType="none"
      statusBarTranslucent={false}
    >
      <TouchableWithoutFeedback onPress={onClose}>
        <Animated.View
          style={[
            StyleSheet.absoluteFill,
            { backgroundColor: "rgba(0, 0, 0, 0.6)" },
            backdropStyle,
          ]}
        >
          <BlurView
            intensity={50}
            style={StyleSheet.absoluteFill}
            tint="dark"
          />
        </Animated.View>
      </TouchableWithoutFeedback>

      <Animated.View
        style={[
          {
            position: "absolute",
            bottom: 0,
            left: 0,
            right: 0,
            height: height,
            backgroundColor: "rgba(0, 0, 0, 0)",
          },
          animatedStyle,
        ]}
      >
        <GlassCard
          className="flex-1 rounded-t-3xl border-t border-zen-border overflow-hidden bg-black"
          contentClassName={`flex-1 ${contentClassName}`}
          intensity={intensity}
        >
          {showHandle && (
            <View className="w-12 h-1 bg-white/20 rounded-full self-center mb-6 mt-2" />
          )}
          {title && (
            <Text className="text-white text-xl font-bold mb-4 px-6">
              {title}
            </Text>
          )}
          {children}
        </GlassCard>
      </Animated.View>
    </Modal>
  );
};
