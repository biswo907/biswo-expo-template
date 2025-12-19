// components/ShimmerSkeleton.tsx
import React, { useEffect, useRef } from "react";
import {
  Animated,
  Dimensions,
  StyleSheet,
  View,
  ViewStyle
} from "react-native";

const SCREEN_WIDTH = Dimensions.get("window").width;

interface Props {
  width?: number | string;
  height?: number;
  radius?: number;
  style?: ViewStyle; // extra custom styles
}

export default function ShimmerSkeleton({
  width = "100%",
  height = 16,
  radius = 8,
  style
}: Props) {
  const shimmer = useRef(new Animated.Value(-SCREEN_WIDTH)).current;

  useEffect(() => {
    Animated.loop(
      Animated.timing(shimmer, {
        toValue: SCREEN_WIDTH,
        duration: 1300,
        useNativeDriver: true
      })
    ).start();
  }, []);

  return (
    <View
      style={[styles.skeleton, { width, height, borderRadius: radius }, style]}
    >
      <Animated.View
        style={[
          styles.shimmer,
          {
            transform: [{ translateX: shimmer }]
          }
        ]}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  skeleton: {
    backgroundColor: "#e3e3e3",
    overflow: "hidden",
    position: "relative"
  },
  shimmer: {
    width: "60%",
    height: "100%",
    // Gradient-like shine using layered opacity
    backgroundColor: "rgba(255,255,255,0.7)",
    opacity: 0.7
  }
});
