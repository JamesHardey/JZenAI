import React, { useState } from "react";
import {
  View,
  ScrollView,
  Alert,
  TouchableOpacity,
  TextInput,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { ThemedText as Text } from "../components/ui/ThemedText";
import { GlassCard } from "../components/ui/GlassCard";
import { AccentButton } from "../components/ui/AccentButton";
import { useStore } from "../store/useStore";
import {
  ArrowLeft,
  Trash2,
  Target,
  Flame,
  Leaf,
  Bot,
  Check,
  Key,
} from "lucide-react-native";
import { AIPersonality } from "../types";

export const SettingsScreen = ({ onClose }: { onClose: () => void }) => {
  const { settings, setSettings } = useStore();
  const [apiKey, setApiKey] = useState(settings.apiKey || "");

  const handleApiKeyChange = (text: string) => {
    setApiKey(text);
    setSettings({ apiKey: text });
  };

  const personalities: {
    id: AIPersonality;
    name: string;
    desc: string;
    icon: React.ElementType;
  }[] = [
    {
      id: "james_clear",
      name: "The Architect",
      desc: "System-focused habit building",
      icon: Target,
    },
    {
      id: "drill_sergeant",
      name: "Commander",
      desc: "Strict, no nonsense execution",
      icon: Flame,
    },
    {
      id: "zen_monk",
      name: "Zen Master",
      desc: "Mindful, calm progress",
      icon: Leaf,
    },
    {
      id: "witty_assistant",
      name: "Sidekick",
      desc: "Fun, sarcastic motivation",
      icon: Bot,
    },
  ];

  const colors = ["indigo", "rose", "emerald", "amber", "teal"];

  const handleClearData = () => {
    Alert.alert("Reset App", "Are you sure? This deletes all goals.", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Reset",
        style: "destructive",
        onPress: () => {
          Alert.alert("Data Cleared");
        },
      },
    ]);
  };

  return (
    <View
      className="flex-1 bg-zen-black"
      style={{ backgroundColor: "#000000" }}
    >
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        className="flex-1"
      >
        {/* <View className="flex-row items-center mb-6 pt-6 px-4">
          <TouchableOpacity
            onPress={onClose}
            className="mr-3 p-2 bg-white/10 rounded-full"
          >
            <ArrowLeft size={20} color="white" />
          </TouchableOpacity>
          <Text className="text-2xl font-bold text-white">Settings</Text>
        </View> */}

        <ScrollView showsVerticalScrollIndicator={false}>
          <Text className="text-zen-text-muted uppercase text-xs font-bold tracking-widest mb-4 px-4">
            Your AI Partner
          </Text>

          <View className="flex-row flex-wrap justify-between px-4">
            {personalities.map((p) => {
              const isSelected = settings.personality === p.id;
              const Icon = p.icon;

              return (
                <TouchableOpacity
                  key={p.id}
                  onPress={() => setSettings({ personality: p.id })}
                  className="w-[48%] mb-4"
                >
                  <GlassCard
                    className={`h-40 rounded-2xl border ${
                      isSelected ? "border-accent-indigo" : "border-zen-border"
                    }`}
                    intensity={isSelected ? 30 : 10}
                    contentClassName="h-full justify-between p-4"
                  >
                    <View className="flex-row justify-between items-start">
                      <View
                        className={`p-2 rounded-xl ${
                          isSelected ? "bg-accent-indigo" : "bg-white/10"
                        }`}
                      >
                        <Icon size={20} color="white" />
                      </View>
                      {isSelected && (
                        <View className="bg-white/20 rounded-full p-1">
                          <Check size={12} color="white" />
                        </View>
                      )}
                    </View>

                    <View>
                      <Text className="text-white font-bold text-base mb-1">
                        {p.name}
                      </Text>
                      <Text className="text-zen-text-muted text-xs leading-4">
                        {p.desc}
                      </Text>
                    </View>
                  </GlassCard>
                </TouchableOpacity>
              );
            })}
          </View>

          <Text className="text-zen-text-muted uppercase text-xs font-bold tracking-widest mb-6 mt-6 px-4">
            App Theme
          </Text>

          <GlassCard className="mx-4 mb-8 rounded-2xl" intensity={10}>
            <View className="flex-row justify-between px-2">
              {colors.map((c) => (
                <TouchableOpacity
                  key={c}
                  onPress={() => setSettings({ accentColor: c as any })}
                  className="items-center"
                >
                  <View
                    className={`w-12 h-12 rounded-full items-center justify-center border-2 mb-2 ${
                      settings.accentColor === c
                        ? "border-white"
                        : "border-transparent"
                    }`}
                    style={{ backgroundColor: getHex(c) }}
                  >
                    {settings.accentColor === c && (
                      <Check size={16} color="white" />
                    )}
                  </View>
                  <Text className="text-xs text-zen-text-muted capitalize">
                    {c}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </GlassCard>

          <Text className="text-zen-text-muted uppercase text-xs font-bold tracking-widest mb-4 px-4">
            API Configuration
          </Text>
          <GlassCard className="mx-4 mb-8 rounded-2xl" intensity={10}>
            <View className="flex-row items-center p-2">
              <View className="p-2 bg-accent-indigo/20 rounded-lg mr-3">
                <Key size={20} color="#6366f1" />
              </View>
              <TextInput
                className="flex-1 text-white text-base h-10 font-sans"
                placeholder="Enter Gemini API Key"
                placeholderTextColor="rgba(255,255,255,0.4)"
                value={apiKey}
                onChangeText={handleApiKeyChange}
                secureTextEntry
              />
            </View>
          </GlassCard>

          <View className="px-4 pb-10">
            <AccentButton
              title="Clear All Data"
              onPress={handleClearData}
              variant="outline"
              icon={<Trash2 size={18} color="rgba(255,255,255,0.7)" />}
            />
            <Text className="text-center text-zen-text-muted text-xs mt-4">
              Version 1.0.0 • JZenAI
            </Text>
          </View>

          <View className="h-20" />
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
};

function getHex(name: string) {
  switch (name) {
    case "rose":
      return "#f43f5e";
    case "emerald":
      return "#10b981";
    case "amber":
      return "#f59e0b";
    case "teal":
      return "#14b8a6";
    default:
      return "#6366f1";
  }
}
