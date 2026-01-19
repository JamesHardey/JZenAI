import React, { useState } from "react";
import { View, TextInput, TouchableOpacity } from "react-native";
import { Sparkles, Send } from "lucide-react-native";
import { GlassCard } from "./GlassCard";
import { ThemedText as Text } from "./ThemedText";
import { useStore } from "../../store/useStore";
import { getThemeColors } from "../../utils/theme";

interface SmartInputBarProps {
  onSubmit: (text: string) => void;
  onAddPress?: () => void;
  isProcessing?: boolean;
}

export const SmartInputBar: React.FC<SmartInputBarProps> = ({
  onSubmit,
  onAddPress,
  isProcessing,
}) => {
  const [text, setText] = useState("");
  const { settings } = useStore();
  const theme = getThemeColors(settings.accentColor);

  const handleSend = () => {
    if (text.trim() && !isProcessing) {
      onSubmit(text);
      setText("");
    }
  };

  return (
    <GlassCard
      className="rounded-full border border-zen-border"
      contentClassName="flex-row items-center px-4 py-1"
    >
      <TouchableOpacity onPress={onAddPress} className="mr-2">
        <View className="bg-white/10 p-2 rounded-full">
          <Text
            className="text-white font-bold leading-3 text-center"
            style={{ fontSize: 16 }}
          >
            +
          </Text>
        </View>
      </TouchableOpacity>
      <Sparkles size={20} color={theme.hex} />
      <TextInput
        className="flex-1 text-white text-base ml-3 mr-3 h-10 font-sans"
        placeholder="Type a goal or task... #tags"
        placeholderTextColor="rgba(255,255,255,0.4)"
        value={text}
        onChangeText={setText}
        onSubmitEditing={handleSend}
        editable={!isProcessing}
      />
      <TouchableOpacity
        onPress={handleSend}
        disabled={!text.trim() || isProcessing}
      >
        <View
          className={`p-2 rounded-full ${
            text.trim() && !isProcessing ? theme.bg : "bg-white/10"
          }`}
        >
          <Send size={16} color="white" />
        </View>
      </TouchableOpacity>
    </GlassCard>
  );
};
