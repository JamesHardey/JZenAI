import React, { useEffect } from "react";
import { View, StyleSheet, Dimensions } from "react-native";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withTiming,
  withRepeat,
  withSequence,
  runOnJS,
} from "react-native-reanimated";
import { ThemedText } from "./ThemedText";
import { Logo } from "./Logo";

interface AnimatedSplashScreenProps {
  onFinish: () => void;
}

export const AnimatedSplashScreen: React.FC<AnimatedSplashScreenProps> = ({
  onFinish,
}) => {
  const scale = useSharedValue(0);
  const rotation = useSharedValue(0);
  const opacity = useSharedValue(1);

  useEffect(() => {
    // Rotation loop
    rotation.value = withRepeat(withTiming(360, { duration: 2000 }), -1);

    // Scale in sequence
    scale.value = withSequence(
      withSpring(1, { damping: 10 }), // Pop in
      withTiming(1.2, { duration: 1500 }), // Slow grow
      withTiming(0, { duration: 500 }, (finished) => {
        if (finished) {
          runOnJS(onFinish)();
        }
      }), // Zoom out to finish
    );

    // Fade out at end
    setTimeout(() => {
      opacity.value = withTiming(0, { duration: 400 });
    }, 2000);
  }, []);

  const animatedStyle = useAnimatedStyle(() => {
    return {
      transform: [
        { scale: scale.value },
        { rotate: `${rotation.value}deg` }, // Use string interpolation for degrees
      ],
    };
  });

  const containerStyle = useAnimatedStyle(() => {
    return {
      opacity: opacity.value,
    };
  });

  return (
    <Animated.View style={[styles.container, containerStyle]}>
      <Animated.View style={[styles.logoContainer, animatedStyle]}>
        <Logo size={96} showText />
      </Animated.View>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "#000",
    alignItems: "center",
    justifyContent: "center",
    zIndex: 99999,
  },
  logoContainer: {
    alignItems: "center",
    justifyContent: "center",
  },
});
