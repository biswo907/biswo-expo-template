import { Dimensions, PixelRatio, Platform } from "react-native";

const { width: screenWidth, height: screenHeight } = Dimensions.get("window");

// Standard mobile baseline
const BASE_WIDTH = 375;

/**
 * Limit the scaling factor for Web/Tablets.
 * If the screen is wider than 600px, we stop scaling linearly
 * so the UI doesn't become giant.
 */
const MAX_SCALE_WIDTH = 600;
const actualWidth =
  screenWidth > MAX_SCALE_WIDTH ? MAX_SCALE_WIDTH : screenWidth;

export const wp = (p: number): number => (screenWidth * p) / 100;

export const hp = (p: number): number => (screenHeight * p) / 100;

export const rf = (size: number): number => {
  const scale = actualWidth / BASE_WIDTH;
  const newSize = size * scale;

  if (Platform.OS === "web") {
    // Web browsers handle font scaling differently; we cap it for readability
    return Math.round(newSize);
  }
  return Math.round(PixelRatio.roundToNearestPixel(newSize));
};

export const rs = (size: number): number => {
  const scale = actualWidth / BASE_WIDTH;
  return size * scale;
};

export default { wp, hp, rf, rs };
