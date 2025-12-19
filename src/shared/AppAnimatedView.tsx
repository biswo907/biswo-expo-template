import React from "react";
import { StyleProp, ViewStyle } from "react-native";
import Animated, {
  ComplexAnimationBuilder,
  FadeInDown,
  FadeInLeft,
  FadeInRight,
  FadeInUp,
  ZoomIn
} from "react-native-reanimated";

type AnimationType =
  | "FadeInDown"
  | "FadeInUp"
  | "FadeInLeft"
  | "FadeInRight"
  | "ZoomIn";

interface AppAnimatedViewProps {
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
  animation?: AnimationType;
  delay?: number;
  duration?: number;
  damping?: number; // For spring animations
}

const AppAnimatedView: React.FC<AppAnimatedViewProps> = ({
  children,
  style,
  animation = "FadeInDown",
  delay = 0,
  duration = 500,
  damping
}) => {
  // Helper to resolve the Reanimated Builder based on string name
  const getAnimation = (): ComplexAnimationBuilder => {
    let animBuilder: any;

    switch (animation) {
      case "FadeInUp":
        animBuilder = FadeInUp;
        break;
      case "FadeInLeft":
        animBuilder = FadeInLeft;
        break;
      case "FadeInRight":
        animBuilder = FadeInRight;
        break;
      case "ZoomIn":
        animBuilder = ZoomIn;
        break;
      case "FadeInDown":
      default:
        animBuilder = FadeInDown;
        break;
    }

    // Apply configuration
    let configuredAnim = animBuilder.delay(delay).duration(duration);

    // If damping is provided, we switch to springify (overrides duration usually, but good for "bouncy" feels)
    if (damping) {
      configuredAnim = configuredAnim.springify().damping(damping);
    }

    return configuredAnim;
  };

  return (
    <Animated.View entering={getAnimation()} style={style}>
      {children}
    </Animated.View>
  );
};

export default AppAnimatedView;
