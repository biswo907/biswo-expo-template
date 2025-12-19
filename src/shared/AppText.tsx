import React from "react";
import { StyleProp, Text, TextProps, TextStyle } from "react-native";
import { Fonts } from "../constants/fonts";

type FontWeightType = "thin" | "light" | "regular" | "medium" | "bold";

interface AppTextProps extends TextProps {
  style?: StyleProp<TextStyle>;
  weight?: FontWeightType;
}

export const AppText: React.FC<AppTextProps> = ({
  style,
  weight = "regular",
  children,
  ...props
}) => {
  return (
    <Text {...props} style={[{ fontFamily: Fonts[weight] }, style]}>
      {children}
    </Text>
  );
};
