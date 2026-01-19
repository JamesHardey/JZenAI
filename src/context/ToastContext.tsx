import React, {
  createContext,
  useContext,
  useState,
  ReactNode,
  useEffect,
} from "react";
import { View, StyleSheet, Dimensions } from "react-native";
import Animated, { FadeInUp, FadeOutUp } from "react-native-reanimated";
import { ThemedText as Text } from "../components/ui/ThemedText";
import { AlertCircle, CheckCircle, Info, XCircle } from "lucide-react-native";
import { getThemeColors } from "../utils/theme";

type ToastType = "success" | "error" | "info" | "warning";

interface ToastContextProps {
  showToast: (message: string, type?: ToastType) => void;
}

const ToastContext = createContext<ToastContextProps | undefined>(undefined);

export const useToast = () => {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error("useToast must be used within a ToastProvider");
  }
  return context;
};

interface ToastProviderProps {
  children: ReactNode;
}

export const ToastProvider: React.FC<ToastProviderProps> = ({ children }) => {
  const [toast, setToast] = useState<{
    message: string;
    type: ToastType;
  } | null>(null);

  const showToast = (message: string, type: ToastType = "info") => {
    setToast({ message, type });
    // Auto hide after 3 seconds
    setTimeout(() => {
      setToast(null);
    }, 3000);
  };

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      {toast && (
        <View style={styles.container} pointerEvents="none">
          <Animated.View exiting={FadeOutUp} entering={FadeInUp}>
            <ToastComponent message={toast.message} type={toast.type} />
          </Animated.View>
        </View>
      )}
    </ToastContext.Provider>
  );
};

const ToastComponent = ({
  message,
  type,
}: {
  message: string;
  type: ToastType;
}) => {
  let bg = "bg-neutral-900";
  let borderColor = "border-white/10";
  let icon = <Info size={20} color="white" />;
  let textColor = "text-white";

  switch (type) {
    case "success":
      bg = "bg-emerald-900";
      borderColor = "border-emerald-500/50";
      icon = <CheckCircle size={20} color="#34d399" />; // Light green
      break;
    case "error":
      bg = "bg-rose-900";
      borderColor = "border-rose-500/50";
      icon = <AlertCircle size={20} color="#fb7185" />; // Light red
      break;
    case "warning":
      bg = "bg-amber-900";
      borderColor = "border-amber-500/50";
      icon = <AlertCircle size={20} color="#fbbf24" />; // Light amber
      break;
  }

  return (
    <View
      className={`flex-row items-center px-4 py-3 rounded-full border ${bg} ${borderColor} shadow-lg shadow-black/50`}
    >
      {icon}
      <Text className={`ml-3 ${textColor} font-medium text-sm`}>{message}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: "absolute",
    top: 60,
    left: 0,
    right: 0,
    alignItems: "center",
    zIndex: 9999,
    elevation: 9999, // Android
  },
});
