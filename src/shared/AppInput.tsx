import { Ionicons } from "@expo/vector-icons";
import React, { useState } from "react";
import {
  StyleProp,
  StyleSheet,
  TextInput,
  TextInputProps,
  TouchableOpacity,
  View,
  ViewStyle
} from "react-native";
import { rf, rs } from "../utils/responsive";
import { AppText } from "./AppText";

// 🔥 Import responsive helpers

interface AppInputProps extends TextInputProps {
  label?: string;
  rightIcon?: React.ReactNode;
  leftComponent?: React.ReactNode;
  containerStyle?: StyleProp<ViewStyle>;
  isPassword?: boolean;
  error?: string;
}

const AppInput: React.FC<AppInputProps> = ({
  label,
  rightIcon,
  leftComponent,
  containerStyle,
  isPassword = false,
  error,
  ...props
}) => {
  const [isFocused, setIsFocused] = useState(false);
  const [secureText, setSecureText] = useState(isPassword);

  return (
    <View style={[styles.container, containerStyle]}>
      {label && <AppText style={styles.label}>{label}</AppText>}

      <View
        style={[
          styles.inputContainer,
          isFocused && !error && styles.inputFocused,
          error && styles.inputError
        ]}
      >
        {leftComponent && (
          <View style={styles.leftComponentRow}>
            {leftComponent}
            <View style={styles.divider} />
          </View>
        )}

        <TextInput
          style={[styles.input, error && styles.inputErrorText]}
          placeholderTextColor={error ? "#D9534F" : "#666"}
          secureTextEntry={isPassword ? secureText : false}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          {...props}
        />

        {isPassword ? (
          props.value && props.value.length > 0 ? (
            <TouchableOpacity onPress={() => setSecureText(!secureText)}>
              <Ionicons
                name={secureText ? "eye-off-outline" : "eye-outline"}
                size={rf(18)}
                color={error ? "#D9534F" : "#666"}
              />
            </TouchableOpacity>
          ) : null
        ) : rightIcon ? (
          <View>{rightIcon}</View>
        ) : null}
      </View>

      {error && <AppText style={styles.errorText}>{error}</AppText>}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: rs(5)
  },
  label: {
    fontSize: rf(13),
    color: "#1A1A1A",
    marginBottom: rs(3)
  },
  inputContainer: {
    height: rs(52),
    borderWidth: 1,
    borderColor: "#E8E8E8",
    // borderColor: COLORS.PRIMARY,
    borderRadius: rs(14),
    paddingHorizontal: rs(16),
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFFFFF"
  },
  inputFocused: {
    borderColor: "#1A1A1A"
  },
  inputError: {
    borderColor: "#D9534F"
  },

  input: {
    flex: 1,
    fontSize: rf(15),
    color: "#000",
    height: "100%",
    fontWeight: "500"
  },

  inputErrorText: {
    color: "#D9534F"
  },

  errorText: {
    color: "#D9534F",
    fontSize: rf(11),
    marginTop: rs(4),
    marginLeft: rs(4)
  },

  leftComponentRow: {
    flexDirection: "row",
    alignItems: "center",
    marginRight: rs(10)
  },
  divider: {
    width: 1,
    height: rs(24),
    backgroundColor: "#E8E8E8",
    marginLeft: rs(10)
  }
});

export default AppInput;
