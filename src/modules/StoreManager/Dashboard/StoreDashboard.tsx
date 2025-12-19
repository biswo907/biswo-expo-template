import COLORS from "@/src/constants/colors";
import { AppText } from "@/src/shared/AppText";
import { rf, rs } from "@/src/utils/responsive";
import { Feather } from "@expo/vector-icons";
import { router } from "expo-router";
import React from "react";
import {
  ImageBackground,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  View
} from "react-native";

const DASHBOARD_STATS = [
  {
    label: "Approved GRN",
    count: 124,
    icon: "check-circle",
    color: COLORS.SUCCESS,
    bg: "#D1FAE5"
  },
  {
    label: "Assigned",
    count: 45,
    icon: "user-check",
    color: COLORS.INFO,
    bg: COLORS.PRIMARY_LIGHT
  },
  {
    label: "Mismatch",
    count: 3,
    icon: "alert-triangle",
    color: COLORS.WARNING,
    bg: "#FEF3C7"
  },
  {
    label: "Rejected",
    count: 8,
    icon: "x-circle",
    color: COLORS.ERROR,
    bg: "#FEE2E2"
  }
];

export default function StoreDashboard() {
  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* --- WOW HEADER --- */}
      <View style={styles.topHeader}>
        <View>
          <AppText style={styles.welcomeText}>Welcome Back,</AppText>
          <AppText weight="bold" style={styles.userName}>
            Store Manager 👋
          </AppText>
        </View>
        <TouchableOpacity style={styles.notificationBtn}>
          <Feather name="bell" size={rf(20)} color={COLORS.PRIMARY} />
          <View style={styles.dot} />
        </TouchableOpacity>
      </View>

      <View style={{ padding: rs(20) }}>
        {/* --- MAIN FEATURE CARD (The "Wow" Card) --- */}
        <TouchableOpacity
          activeOpacity={0.9}
          style={styles.mainActionCard}
          onPress={() => router.push("/(protected)/grn")}
        >
          <ImageBackground
            source={{
              uri: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=2070&auto=format&fit=crop"
            }}
            style={styles.backgroundImage}
            imageStyle={{ borderRadius: rs(20), opacity: 0.15 }}
          >
            <View style={styles.mainCardContent}>
              <View>
                <AppText style={styles.mainLabel}>Pending Verification</AppText>
                <AppText weight="bold" style={styles.mainCount}>
                  07 <AppText style={styles.units}>Meters</AppText>
                </AppText>
              </View>
              <View style={styles.glassCircle}>
                <Feather name="arrow-right" size={rf(24)} color="#FFF" />
              </View>
            </View>
          </ImageBackground>
        </TouchableOpacity>

        {/* --- STATS GRID --- */}
        <View style={styles.sectionHeader}>
          <AppText weight="bold" style={styles.sectionTitle}>
            Inventory Overview
          </AppText>
          <TouchableOpacity>
            <AppText style={styles.viewAll}>View Details</AppText>
          </TouchableOpacity>
        </View>

        <View style={styles.statsGrid}>
          {DASHBOARD_STATS.map((stat, index) => (
            <TouchableOpacity
              key={index}
              style={styles.halfCard}
              activeOpacity={0.7}
            >
              <View style={[styles.miniIconBox, { backgroundColor: stat.bg }]}>
                <Feather
                  name={stat.icon as any}
                  size={rf(18)}
                  color={stat.color}
                />
              </View>
              <View>
                <AppText weight="bold" style={styles.miniStatCount}>
                  {stat.count}
                </AppText>
                <AppText style={styles.miniStatLabel}>{stat.label}</AppText>
              </View>
            </TouchableOpacity>
          ))}
        </View>

        {/* --- QUICK ACTIONS --- */}
        <AppText
          weight="bold"
          style={[styles.sectionTitle, { marginTop: rs(25) }]}
        >
          Quick Actions
        </AppText>
        <View style={styles.quickActionsRow}>
          <ActionItem
            icon="plus-square"
            label="Add New"
            color={COLORS.PRIMARY}
          />
          <ActionItem icon="truck" label="Dispatch" color={COLORS.INFO} />
          <ActionItem icon="bar-chart-2" label="Reports" color="#8B5CF6" />
          <ActionItem
            icon="settings"
            label="Config"
            color={COLORS.TEXT_SECONDARY}
          />
        </View>
      </View>
    </ScrollView>
  );
}

// Sub-component for Quick Actions
const ActionItem = ({
  icon,
  label,
  color
}: {
  icon: any;
  label: string;
  color: string;
}) => (
  <TouchableOpacity style={styles.actionItem}>
    <View style={[styles.actionIconBox, { backgroundColor: color + "15" }]}>
      <Feather name={icon} size={rf(22)} color={color} />
    </View>
    <AppText style={styles.actionLabel}>{label}</AppText>
  </TouchableOpacity>
);

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.BACKGROUND },
  topHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: rs(20),
    paddingTop: rs(40),
    paddingBottom: rs(10)
  },
  welcomeText: { fontSize: rf(14), color: COLORS.TEXT_SECONDARY },
  userName: { fontSize: rf(22), color: COLORS.TEXT_DARK },
  notificationBtn: {
    width: rs(45),
    height: rs(45),
    borderRadius: rs(12),
    backgroundColor: COLORS.SURFACE,
    justifyContent: "center",
    alignItems: "center",
    elevation: 2,
    shadowOpacity: 0.1
  },
  dot: {
    position: "absolute",
    top: 12,
    right: 12,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: COLORS.ERROR,
    borderWidth: 1,
    borderColor: "#FFF"
  },
  mainActionCard: {
    backgroundColor: COLORS.PRIMARY,
    borderRadius: rs(20),
    marginBottom: rs(25),
    elevation: 8,
    shadowColor: COLORS.PRIMARY,
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.3,
    shadowRadius: 15
  },
  backgroundImage: { padding: rs(25) },
  mainCardContent: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center"
  },
  mainLabel: {
    color: "rgba(255,255,255,0.8)",
    fontSize: rf(14),
    marginBottom: rs(5)
  },
  mainCount: { color: "#FFF", fontSize: rf(36) },
  units: { fontSize: rf(16), fontWeight: "normal", opacity: 0.8 },
  glassCircle: {
    width: rs(55),
    height: rs(55),
    borderRadius: rs(28),
    backgroundColor: "rgba(255,255,255,0.2)",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.3)"
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: rs(15)
  },
  sectionTitle: { fontSize: rf(18), color: COLORS.TEXT_DARK },
  viewAll: { fontSize: rf(12), color: COLORS.PRIMARY, fontWeight: "600" },
  statsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    gap: rs(12)
  },
  halfCard: {
    width: "48%",
    backgroundColor: COLORS.SURFACE,
    borderRadius: rs(16),
    padding: rs(15),
    flexDirection: "row",
    alignItems: "center",
    gap: rs(12),
    borderWidth: 1,
    borderColor: "rgba(0,0,0,0.03)",
    elevation: 2,
    shadowOpacity: 0.05
  },
  miniIconBox: {
    width: rs(40),
    height: rs(40),
    borderRadius: rs(10),
    justifyContent: "center",
    alignItems: "center"
  },
  miniStatCount: { fontSize: rf(18), color: COLORS.TEXT_PRIMARY },
  miniStatLabel: { fontSize: rf(11), color: COLORS.TEXT_SECONDARY },
  quickActionsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: rs(10)
  },
  actionItem: { alignItems: "center" },
  actionIconBox: {
    width: rs(60),
    height: rs(60),
    borderRadius: rs(18),
    justifyContent: "center",
    alignItems: "center",
    marginBottom: rs(8)
  },
  actionLabel: { fontSize: rf(12), color: COLORS.TEXT_DARK, fontWeight: "500" }
});
