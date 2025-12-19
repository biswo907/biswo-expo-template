import { Platform } from "react-native";

/**
 * Local font names used in styles
 * Make sure fonts are loaded inside _layout.tsx using useFonts()
 */

export const Fonts = {
  thin: "Poppins-Thin",
  light: "Poppins-Light",
  regular: "Poppins-Regular",
  medium: "Poppins-Medium",
  bold: "Poppins-Bold",

  ...Platform.select({
    ios: {
      sans: "system-ui",
      serif: "ui-serif",
      rounded: "ui-rounded",
      mono: "ui-monospace"
    },
    android: {
      sans: "normal",
      serif: "serif",
      rounded: "normal",
      mono: "monospace"
    },
    web: {
      sans: "'Poppins-Regular', system-ui, sans-serif",
      serif: "Georgia, serif",
      rounded: "'Poppins-Regular', sans-serif",
      mono: "monospace"
    },
    default: {
      sans: "normal",
      serif: "serif",
      rounded: "normal",
      mono: "monospace"
    }
  })
};
