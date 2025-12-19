import * as Haptics from "expo-haptics";
import React, { createContext, useContext, useState } from "react";
import {
  Platform,
  StyleSheet,
  TouchableOpacity,
  View,
  useWindowDimensions
} from "react-native";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring
} from "react-native-reanimated";
import PageWrapper from "../shared/PageWrapper";

// ─────────────────────────────
// ✅ 1. CREATE CONTEXT & HOOK
// ─────────────────────────────

interface TabContextType {
  activeTab: string;
  jumpToTab: (tabId: string) => void;
}

const TabContext = createContext<TabContextType | undefined>(undefined);

export const useGlobalTab = () => {
  const context = useContext(TabContext);
  if (!context) {
    throw new Error("useGlobalTab must be used within a GlobalTabView");
  }
  return context;
};

// ─────────────────────────────
// ✅ TYPES
// ─────────────────────────────

// Props passed to your icon function
export interface TabIconProps {
  color: string;
  size: number;
  focused: boolean;
}

export interface TabItem {
  id: string;
  label: string;
  // 👇 CHANGED: Now accepts a function returning a React Node
  icon: (props: TabIconProps) => React.ReactNode;
  component: React.ComponentType<any>;
}

interface GlobalTabViewProps {
  tabs: TabItem[];
}

// ─────────────────────────────
// ✅ COMPONENT
// ─────────────────────────────

export default function GlobalTabView({ tabs }: GlobalTabViewProps) {
  const [activeTab, setActiveTab] = useState<string>(tabs[0].id);

  const { width: SCREEN_WIDTH } = useWindowDimensions();
  const tabWidth = SCREEN_WIDTH / tabs.length;
  const translateX = useSharedValue(0);

  // 🔹 Main Logic to switch tabs
  const handleTabPress = (index: number, tabId: string) => {
    setActiveTab(tabId);

    translateX.value = withSpring(index * tabWidth, {
      damping: 20,
      stiffness: 150,
      mass: 0.5
    });

    Haptics.selectionAsync();
  };

  // 🔹 Helper for children components to jump tabs
  const jumpToTab = (tabId: string) => {
    const index = tabs.findIndex((t) => t.id === tabId);
    if (index !== -1) {
      handleTabPress(index, tabId);
    } else {
      console.warn(`Tab with id "${tabId}" not found.`);
    }
  };

  const activeTabData = tabs.find((t) => t.id === activeTab)!;
  const ActiveComponent = activeTabData.component;

  const animatedIndicatorStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: translateX.value }],
    width: tabWidth
  }));

  return (
    <TabContext.Provider value={{ activeTab, jumpToTab }}>
      <PageWrapper>
        <View style={{ flex: 1, backgroundColor: "#F8FAFC" }}>
          {/* ACTIVE SCREEN */}
          <Animated.View style={{ flex: 1 }}>
            <ActiveComponent />
          </Animated.View>

          {/* TAB BAR UI */}
          <View style={[styles.tabBarContainer, { width: SCREEN_WIDTH }]}>
            <Animated.View
              style={[styles.activeIndicator, animatedIndicatorStyle]}
            >
              <View style={styles.activeIndicatorInner} />
            </Animated.View>

            <View style={styles.tabsRow}>
              {tabs.map((tab, index) => {
                const isActive = activeTab === tab.id;

                // Define dynamic colors
                const iconColor = isActive ? "#FFFFFF" : "#64748B";

                return (
                  <TouchableOpacity
                    key={tab.id}
                    onPress={() => handleTabPress(index, tab.id)}
                    style={[styles.tabButton, { width: tabWidth }]}
                    activeOpacity={0.7}
                  >
                    <Animated.View
                      style={{
                        alignItems: "center",
                        justifyContent: "center",
                        // Shadow moved to container so it applies to any Icon component
                        shadowColor: isActive ? "#FFF" : "transparent",
                        shadowOpacity: isActive ? 0.3 : 0,
                        shadowRadius: 5
                      }}
                    >
                      {/* 👇 RENDER THE ICON FUNCTION */}
                      {tab.icon({
                        color: iconColor,
                        size: 26,
                        focused: isActive
                      })}
                    </Animated.View>
                  </TouchableOpacity>
                );
              })}
            </View>
          </View>
        </View>
      </PageWrapper>
    </TabContext.Provider>
  );
}

const styles = StyleSheet.create({
  tabBarContainer: {
    position: "absolute",
    bottom: 0,
    height: Platform.OS === "ios" ? 90 : 70,
    paddingBottom: Platform.OS === "ios" ? 20 : 0,
    backgroundColor: "#F0F9FF",
    borderTopWidth: 1,
    borderTopColor: "rgba(255,255,255,0.8)",
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    shadowColor: "#0EA5E9",
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 10
  },
  tabsRow: { flexDirection: "row", height: "100%", width: "100%" },
  tabButton: {
    justifyContent: "center",
    alignItems: "center",
    height: "100%",
    zIndex: 2
  },
  activeIndicator: {
    position: "absolute",
    height: "100%",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 1
  },
  activeIndicatorInner: {
    width: 50,
    height: 50,
    borderRadius: 100,
    backgroundColor: "#1A73E8",
    shadowColor: "#1A73E8",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 5,
    borderTopWidth: 1,
    borderTopColor: "rgba(255,255,255,0.4)"
  }
});
