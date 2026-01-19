import React from "react";
import { Text, TextProps, StyleSheet, TextStyle } from "react-native";

export const ThemedText: React.FC<TextProps> = ({
  className = "",
  style,
  ...props
}) => {
  // Determine font family based on weight classes or style
  // We default to font-sans (Regular) -> Outfit-Regular
  let targetFont = "Outfit-Regular";

  const flattenedStyle = StyleSheet.flatten(style) as TextStyle;
  const fontWeight = flattenedStyle?.fontWeight;

  // Check class strings
  if (
    className.includes("font-bold") ||
    className.includes("font-outfit-bold")
  ) {
    targetFont = "Outfit-Bold";
  } else if (
    className.includes("font-medium") ||
    className.includes("font-outfit-medium")
  ) {
    targetFont = "Outfit-Medium";
  }

  // Check style object (stronger check priority)
  if (
    fontWeight === "bold" ||
    fontWeight === "700" ||
    fontWeight === "800" ||
    fontWeight === "900"
  ) {
    targetFont = "Outfit-Bold";
  } else if (fontWeight === "500" || fontWeight === "600") {
    targetFont = "Outfit-Medium";
  }

  return (
    <Text
      className={className}
      style={[
        style,
        {
          fontFamily: targetFont,
          fontWeight: undefined, // Force unset weight so RN uses the font file
        },
      ]}
      {...props}
    />
  );
};
