import COLORS from "@/src/constants/colors";
import React from "react";
import {
  ActivityIndicator,
  StyleProp,
  StyleSheet,
  TextStyle,
  TouchableOpacity,
  ViewStyle
} from "react-native";
import { AppText } from "./AppText";

interface AppButtonProps {
  title: string;
  onPress: () => void;
  isLoading?: boolean;
  disabled?: boolean;
  style?: StyleProp<ViewStyle>;
  textStyle?: StyleProp<TextStyle>;
}

const AppButton: React.FC<AppButtonProps> = ({
  title,
  onPress,
  isLoading = false,
  disabled = false,
  style,
  textStyle
}) => {
  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.8}
      disabled={isLoading || disabled}
      style={[
        styles.container,
        style,
        (isLoading || disabled) && styles.disabled
      ]}
    >
      {isLoading ? (
        <ActivityIndicator size="small" color={COLORS.TEXT_DARK} />
      ) : (
        <AppText style={[styles.text, textStyle]}>{title}</AppText>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.PRIMARY,
    height: 56,
    borderRadius: 30,
    justifyContent: "center",
    alignItems: "center",
    width: "100%"

    // shadowColor: COLORS.SHADOW,
    // shadowOffset: { width: 0, height: 4 },
    // shadowOpacity: 0.3,
    // shadowRadius: 8,
    // elevation: 5
  },
  text: {
    fontSize: 16,
    fontWeight: "semibold",
    color: COLORS.TEXT_DARK
  },
  disabled: {
    opacity: 0.5
  }
});

export default AppButton;
