import { Ionicons } from "@expo/vector-icons";
import React from "react";
import { StyleSheet, TouchableOpacity, ViewStyle } from "react-native";

interface AppCheckboxProps {
  checked: boolean;
  onPress: () => void;
  size?: number;
  activeColor?: string;
  style?: ViewStyle;
}

const AppCheckbox: React.FC<AppCheckboxProps> = ({
  checked,
  onPress,
  size = 24,
  activeColor = "#D4F15D", // Your Lime Green brand color
  style
}) => {
  return (
    <TouchableOpacity
      activeOpacity={0.8}
      onPress={onPress}
      style={[
        styles.container,
        { width: size, height: size, borderRadius: size / 4 },
        checked
          ? { backgroundColor: activeColor, borderColor: activeColor }
          : styles.inactive,
        style
      ]}
    >
      {checked && (
        <Ionicons name="checkmark" size={size * 0.7} color="#1A1A1A" />
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 2
  },
  inactive: {
    backgroundColor: "transparent",
    borderColor: "#E8E8E8"
  }
});

export default AppCheckbox;
