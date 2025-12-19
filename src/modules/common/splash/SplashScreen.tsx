import { router } from "expo-router";
import React, { useEffect } from "react";
import { StyleSheet, Text, View } from "react-native";
import Animated, {
  FadeInDown,
  ZoomIn,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withTiming
} from "react-native-reanimated";

export default function SplashScreen() {
  const glowScale = useSharedValue(1);
  const glowOpacity = useSharedValue(0.4);

  useEffect(() => {
    glowScale.value = withRepeat(
      withTiming(1.25, { duration: 1500 }),
      -1,
      true
    );

    glowOpacity.value = withRepeat(
      withTiming(0.1, { duration: 1500 }),
      -1,
      true
    );

    const timeout = setTimeout(() => {
      router.replace("/(auth)");
    }, 3000);

    return () => clearTimeout(timeout);
  }, []);

  // Animated glow behind the logo
  const glowStyle = useAnimatedStyle(() => ({
    transform: [{ scale: glowScale.value }],
    opacity: glowOpacity.value
  }));

  return (
    <View style={styles.container}>
      {/* Animated soft glowing circle */}
      <Animated.View style={[styles.glow, glowStyle]} />

      {/* Logo + Title Section */}
      <View style={styles.centerContent}>
        {/* Glassmorphic Logo */}
        <Animated.View
          entering={ZoomIn.springify().damping(12).stiffness(90).delay(300)}
          style={styles.logoCard}
        >
          <Text style={styles.logoText}>R</Text>
        </Animated.View>

        {/* Radiants */}
        <Animated.Text
          entering={FadeInDown.springify().delay(650)}
          style={styles.title}
        >
          Radiants Mmg
        </Animated.Text>

        {/* Subtitle */}
        <Animated.Text
          entering={FadeInDown.springify().delay(900)}
          style={styles.subtitle}
        >
          Civiletric PVT LTD
        </Animated.Text>
      </View>

      {/* Version */}
      <Animated.Text entering={FadeInDown.delay(1500)} style={styles.version}>
        v1.0.0
      </Animated.Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#EEF2FF",
    justifyContent: "center",
    alignItems: "center"
  },

  // Soft glowing circle
  glow: {
    position: "absolute",
    width: 280,
    height: 280,
    borderRadius: 140,
    backgroundColor: "#6366F1",
    opacity: 0.2,
    shadowColor: "#6366F1",
    shadowOpacity: 0.7,
    shadowRadius: 40,
    shadowOffset: { width: 0, height: 0 }
  },

  centerContent: {
    alignItems: "center",
    zIndex: 10
  },

  // Glass-like logo card
  logoCard: {
    width: 110,
    height: 110,
    borderRadius: 30,
    backgroundColor: "rgba(255, 255, 255, 0.3)",
    backdropFilter: "blur(10px)", // works in RN using expo-blur but harmless here
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.4)",
    shadowColor: "#6366F1",
    shadowOpacity: 0.25,
    shadowRadius: 30,
    elevation: 10,
    marginBottom: 20
  },

  logoText: {
    fontSize: 58,
    fontWeight: "900",
    color: "#FFFFFF"
  },

  title: {
    fontSize: 40,
    fontWeight: "800",
    color: "#1E1B4B",
    letterSpacing: -0.5
  },

  subtitle: {
    marginTop: 6,
    fontSize: 16,
    fontWeight: "500",
    color: "#4338CA",
    letterSpacing: 0.3
  },

  version: {
    position: "absolute",
    bottom: 50,
    fontSize: 12,
    color: "#94A3B8"
  }
});
