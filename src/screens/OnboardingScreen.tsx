import React, { useState } from "react";
import { View, Dimensions, TouchableOpacity, FlatList } from "react-native";
import { ThemedText as Text } from "../components/ui/ThemedText";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withTiming,
  interpolate,
  Extrapolation,
  useAnimatedScrollHandler,
  SharedValue,
} from "react-native-reanimated";
import { ScreenLayout } from "../components/ui/ScreenLayout";
import { GlassCard } from "../components/ui/GlassCard";
import { AccentButton } from "../components/ui/AccentButton";
import { useStore } from "../store/useStore";
import { CheckCircle, Zap, Target, ArrowRight } from "lucide-react-native";

const { width, height } = Dimensions.get("window");

const SLIDES = [
  {
    id: "1",
    title: "Zen Productivity",
    description:
      "Transform your chaos into a structured flow. Deep work meets mindful tracking.",
    icon: <Target size={60} color="#6366f1" />,
    color: "indigo",
  },
  {
    id: "2",
    title: "AI-Powered Parsing",
    description:
      "Just speak naturally. We convert your thoughts into actionable weekly goals.",
    icon: <Zap size={60} color="#f59e0b" />,
    color: "amber",
  },
  {
    id: "3",
    title: "Weekly Flow",
    description:
      "Focus on the week, not just the day. Smart progress tracking keeps you aligned.",
    icon: <CheckCircle size={60} color="#10b981" />,
    color: "emerald",
  },
];

// Separate component for slide item to properly use hooks
const SlideItem = ({
  item,
  index,
  scrollX,
}: {
  item: (typeof SLIDES)[0];
  index: number;
  scrollX: SharedValue<number>;
}) => {
  const inputRange = [(index - 1) * width, index * width, (index + 1) * width];

  const animatedStyle = useAnimatedStyle(() => {
    const scale = interpolate(
      scrollX.value,
      inputRange,
      [0.8, 1, 0.8],
      Extrapolation.CLAMP,
    );
    const opacity = interpolate(
      scrollX.value,
      inputRange,
      [0.5, 1, 0.5],
      Extrapolation.CLAMP,
    );
    return {
      transform: [{ scale }],
      opacity,
    };
  });

  return (
    <View
      style={{
        width,
        alignItems: "center",
        justifyContent: "center",
        padding: 20,
      }}
    >
      <Animated.View
        style={[{ alignItems: "center", width: "100%" }, animatedStyle]}
      >
        <GlassCard
          className="w-full h-[75%] items-center justify-center p-8 border-t border-zen-glass"
          intensity={20}
        >
          <View
            className={`w-32 h-32 rounded-full bg-white/5 items-center justify-center mb-8 border border-white/10`}
          >
            {item.icon}
          </View>
          <Text className="text-3xl font-bold text-white text-center mb-4">
            {item.title}
          </Text>
          <Text className="text-zen-text-secondary text-center text-lg leading-6">
            {item.description}
          </Text>
        </GlassCard>
      </Animated.View>
    </View>
  );
};

// Separate component for pagination dot
const PaginationDot = ({
  index,
  scrollX,
}: {
  index: number;
  scrollX: SharedValue<number>;
}) => {
  const animatedDotStyle = useAnimatedStyle(() => {
    const inputRange = [
      (index - 1) * width,
      index * width,
      (index + 1) * width,
    ];
    const widthDot = interpolate(
      scrollX.value,
      inputRange,
      [10, 30, 10],
      Extrapolation.CLAMP,
    );
    const opacity = interpolate(
      scrollX.value,
      inputRange,
      [0.5, 1, 0.5],
      Extrapolation.CLAMP,
    );
    return {
      width: widthDot,
      opacity,
    };
  });

  return (
    <Animated.View
      style={[
        {
          height: 10,
          borderRadius: 5,
          backgroundColor: "white",
          marginRight: 8,
        },
        animatedDotStyle,
      ]}
    />
  );
};

import { useRouter } from "expo-router";

// ... existing imports

export const OnboardingScreen = () => {
  const { setSettings } = useStore();
  const router = useRouter();
  const scrollX = useSharedValue(0);
  const [currentIndex, setCurrentIndex] = useState(0);
  const flatListRef = React.useRef<FlatList>(null);

  const onScroll = useAnimatedScrollHandler({
    onScroll: (event) => {
      scrollX.value = event.contentOffset.x;
    },
  });

  const finishOnboarding = () => {
    setSettings({ hasCompletedOnboarding: true });
    router.replace("/dashboard");
  };

  const handleNext = () => {
    if (currentIndex < SLIDES.length - 1) {
      flatListRef.current?.scrollToIndex({
        index: currentIndex + 1,
        animated: true,
      });
    } else {
      finishOnboarding();
    }
  };

  return (
    <ScreenLayout className="justify-center">
      <View className="flex-1 justify-center">
        <Animated.FlatList
          ref={flatListRef as any}
          data={SLIDES}
          renderItem={({ item, index }) => (
            <SlideItem item={item} index={index} scrollX={scrollX} />
          )}
          keyExtractor={(item) => item.id}
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          onScroll={onScroll}
          scrollEventThrottle={16}
          onMomentumScrollEnd={(ev) => {
            setCurrentIndex(Math.round(ev.nativeEvent.contentOffset.x / width));
          }}
          getItemLayout={(_, index) => ({
            length: width,
            offset: width * index,
            index,
          })}
        />
      </View>

      <View className="h-[20%] justify-between pb-10 px-8">
        <View className="flex-row justify-center space-x-2 mb-8">
          {SLIDES.map((_, index) => (
            <PaginationDot key={index} index={index} scrollX={scrollX} />
          ))}
        </View>

        <AccentButton
          title={currentIndex === SLIDES.length - 1 ? "Get Started" : "Next"}
          onPress={handleNext}
          icon={
            currentIndex === SLIDES.length - 1 ? (
              <Zap size={20} color="white" />
            ) : (
              <ArrowRight size={20} color="white" />
            )
          }
        />

        {currentIndex < SLIDES.length - 1 && (
          <TouchableOpacity
            onPress={finishOnboarding}
            className="mt-4 self-center"
          >
            <Text className="text-zen-text-muted text-sm uppercase tracking-widest font-bold">
              Skip
            </Text>
          </TouchableOpacity>
        )}
      </View>
    </ScreenLayout>
  );
};
