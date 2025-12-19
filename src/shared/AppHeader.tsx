import React from "react";
import {
  StyleProp,
  StyleSheet,
  TouchableOpacity,
  View,
  ViewStyle
} from "react-native";
import AppIcon from "../constants/appIcons";
import { rf, rs } from "../utils/responsive";
import { AppText } from "./AppText";

interface AppHeaderProps {
  title?: string;
  showBackButton?: boolean;
  onBackPress?: () => void;
  rightIcon?: React.ReactNode;
  onRightPress?: () => void; // ⭐ NEW
  containerStyle?: StyleProp<ViewStyle>;
}

const AppHeader: React.FC<AppHeaderProps> = ({
  title,
  showBackButton = true,
  onBackPress,
  rightIcon,
  onRightPress,
  containerStyle
}) => {
  return (
    <View style={[styles.headerContainer, containerStyle]}>
      {/* LEFT BACK BTN */}
      {showBackButton ? (
        <TouchableOpacity onPress={onBackPress} style={styles.backButton}>
          <AppIcon.ArrowLeftIcon />
        </TouchableOpacity>
      ) : (
        <View style={styles.leftPlaceholder} />
      )}

      {/* TITLE */}
      {title ? (
        <AppText style={styles.title} numberOfLines={1}>
          {title}
        </AppText>
      ) : (
        <View style={{ flex: 1 }} />
      )}

      {/* RIGHT ICON */}
      {rightIcon ? (
        <TouchableOpacity
          onPress={onRightPress}
          style={styles.rightContainer}
          hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
        >
          {rightIcon}
        </TouchableOpacity>
      ) : (
        <View style={styles.rightContainer} />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  headerContainer: {
    width: "100%",
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: rs(16),
    paddingVertical: rs(12),
    // backgroundColor: "#cae9fdff",
    backgroundColor: "#cae9fdff",

    // ⭐ Bottom Border Added
    borderBottomWidth: 1,
    borderBottomColor: "#EAEAEA"
  },

  backButton: {
    width: rs(40),
    height: rs(40),
    borderWidth: 1,
    borderColor: "#E0E0E0",
    borderRadius: rs(12),
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#acddfeff"
  },

  leftPlaceholder: {
    width: rs(40),
    height: rs(40)
  },

  title: {
    flex: 1,
    textAlign: "center",
    fontSize: rf(17),
    fontWeight: "600",
    color: "#000"
  },

  rightContainer: {
    width: rs(40),
    height: rs(40),
    justifyContent: "center",
    alignItems: "center"
  }
});

export default AppHeader;
