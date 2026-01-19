import React, { createContext, useContext, useState, ReactNode } from "react";
import { View, Modal, TouchableOpacity, Dimensions } from "react-native";
import { ThemedText as Text } from "../components/ui/ThemedText";
import { AlertTriangle, Check, X } from "lucide-react-native";
import { BlurView } from "expo-blur";
import Animated, {
  FadeIn,
  FadeOut,
  ZoomIn,
  ZoomOut,
} from "react-native-reanimated";

interface ConfirmOptions {
  title: string;
  message: string;
  confirmText?: string;
  cancelText?: string;
  type?: "danger" | "neutral";
  onConfirm: () => void;
  onCancel?: () => void;
}

interface ConfirmationContextProps {
  confirm: (options: ConfirmOptions) => void;
}

const ConfirmationContext = createContext<ConfirmationContextProps | undefined>(
  undefined,
);

export const useConfirmation = () => {
  const context = useContext(ConfirmationContext);
  if (!context) {
    throw new Error(
      "useConfirmation must be used within a ConfirmationProvider",
    );
  }
  return context;
};

export const ConfirmationProvider = ({ children }: { children: ReactNode }) => {
  const [visible, setVisible] = useState(false);
  const [options, setOptions] = useState<ConfirmOptions | null>(null);

  const confirm = (opts: ConfirmOptions) => {
    setOptions(opts);
    setVisible(true);
  };

  const handleConfirm = () => {
    if (options?.onConfirm) options.onConfirm();
    setVisible(false);
  };

  const handleCancel = () => {
    if (options?.onCancel) options.onCancel();
    setVisible(false);
  };

  return (
    <ConfirmationContext.Provider value={{ confirm }}>
      {children}
      <Modal transparent visible={visible} animationType="none">
        <View className="flex-1 items-center justify-center bg-black/60">
          {/* Backdrop Blur if supported, or just darken */}
          <Animated.View
            entering={ZoomIn.duration(200)}
            exiting={ZoomOut.duration(200)}
            className="w-[85%] max-w-sm bg-neutral-900 border border-white/10 rounded-3xl overflow-hidden shadow-2xl shadow-black"
          >
            <View className="items-center p-6">
              <View
                className={`w-16 h-16 rounded-full items-center justify-center mb-4 ${
                  options?.type === "danger"
                    ? "bg-rose-500/10"
                    : "bg-indigo-500/10"
                }`}
              >
                <AlertTriangle
                  size={32}
                  color={options?.type === "danger" ? "#f43f5e" : "#6366f1"}
                />
              </View>

              <Text className="text-xl font-bold text-white text-center mb-2">
                {options?.title}
              </Text>

              <Text className="text-zen-text-secondary text-center leading-relaxed">
                {options?.message}
              </Text>
            </View>

            {/* Footer Buttons */}
            <View className="flex-row border-t border-white/10">
              <TouchableOpacity
                onPress={handleCancel}
                className="flex-1 py-4 items-center justify-center border-r border-white/10 bg-white/5 active:bg-white/10"
              >
                <Text className="text-white font-semibold">
                  {options?.cancelText || "Cancel"}
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                onPress={handleConfirm}
                className={`flex-1 py-4 items-center justify-center active:bg-white/5 ${
                  options?.type === "danger"
                    ? "bg-rose-500/10"
                    : "bg-indigo-500/10"
                }`}
              >
                <Text
                  className={`font-bold ${
                    options?.type === "danger"
                      ? "text-rose-500"
                      : "text-indigo-400"
                  }`}
                >
                  {options?.confirmText || "Confirm"}
                </Text>
              </TouchableOpacity>
            </View>
          </Animated.View>
        </View>
      </Modal>
    </ConfirmationContext.Provider>
  );
};
