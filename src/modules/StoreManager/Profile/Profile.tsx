import { Feather, MaterialCommunityIcons } from "@expo/vector-icons";
import React from "react";
import {
  ScrollView,
  StatusBar,
  StyleSheet,
  TouchableOpacity,
  View
} from "react-native";

// Contexts
import { useAuth } from "@/src/contexts/AuthContext";
import { useActionModal } from "@/src/contexts/ConfirmModalContext";

// Components & Utils
import { useGlobalTab } from "@/src/components/GlobalTabView";
import { AppText } from "@/src/shared/AppText";
import { rf, rs } from "@/src/utils/responsive";
import { router } from "expo-router";

// --- Global Constants ---
import COLORS from "@/src/constants/colors";

export default function ProfileScreen() {
  const { openModal } = useActionModal();
  const { logout } = useAuth();

  // 🔹 Use the hook to get the jump function
  const { jumpToTab } = useGlobalTab();

  // --- Handlers ---

  const handleLogoutPress = () => {
    openModal({
      title: "Log Out",
      message: "Are you sure you want to log out of the admin panel?",
      confirmText: "Log Out",
      cancelText: "Cancel",
      onConfirm: async () => {
        try {
          await new Promise((resolve) => setTimeout(resolve, 1000)); // Fake wait
          await logout();
          return true;
        } catch (error) {
          console.error("Logout failed", error);
          return false;
        }
      }
    });
  };

  const handleNavigation = (destination: string) => {
    console.log(`Navigating to: ${destination}`);

    if (destination === "GRN") {
      jumpToTab("search");
    } else if (destination === "Inventory") {
      jumpToTab("home");
    } else if (destination === "field-user") {
      router.push({
        pathname: "/(protected)/fieldUser"
      });
    } else if (destination === "Transfer") {
      // router.push('/transfers');
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.BACKGROUND} />

      {/* Header */}
      <View style={styles.header}>
        <View>
          <AppText weight="bold" style={styles.headerTitle}>
            My Profile
          </AppText>
          <AppText weight="regular" style={styles.headerSubtitle}>
            Store Manager
          </AppText>
        </View>
        <TouchableOpacity style={styles.logoutBtn} onPress={handleLogoutPress}>
          <Feather name="log-out" size={rf(20)} color={COLORS.ERROR} />
        </TouchableOpacity>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* 1. Profile Card Section */}
        <View style={styles.profileCard}>
          <View style={styles.profileRow}>
            <View style={styles.avatarContainer}>
              <AppText weight="bold" style={styles.avatarText}>
                MS
              </AppText>
            </View>
            <View style={styles.profileInfo}>
              <AppText weight="bold" style={styles.storeName}>
                Mike Store
              </AppText>
              <AppText weight="medium" style={styles.warehouseLabel}>
                Warehouse A • ID: #8832
              </AppText>
              <View style={styles.statusBadge}>
                <View style={styles.activeDot} />
                <AppText weight="medium" style={styles.statusText}>
                  Online
                </AppText>
              </View>
            </View>
          </View>
        </View>

        {/* 2. Key Stats Grid */}
        <AppText weight="bold" style={styles.sectionTitle}>
          Overview
        </AppText>
        <View style={styles.statsGrid}>
          <StatCard
            number="12"
            label="Pending GRN"
            icon="file-document-outline"
            color={COLORS.WARNING}
            bg="#FFF9C4" // Light Yellow
          />
          <StatCard
            number="450"
            label="Stock Item"
            icon="cube-outline"
            color={COLORS.SUCCESS}
            bg="#DCFCE7" // Light Green
          />
          <StatCard
            number="5"
            label="Issues"
            icon="alert-outline"
            color={COLORS.ERROR}
            bg="#FEE2E2" // Light Red
          />
          <StatCard
            number="98%"
            label="Performance"
            icon="chart-line"
            color={COLORS.INFO}
            bg="#DBEAFE" // Light Blue
          />
        </View>

        {/* 4. Menu List (Profile Settings) */}
        <AppText weight="bold" style={styles.sectionTitle}>
          Account & Settings
        </AppText>
        <View style={styles.menuList}>
          <MenuItem
            icon="account-cog-outline"
            label="Edit Profile Details"
            onPress={() => handleNavigation("EditProfile")}
          />
          <MenuItem
            icon="shield-lock-outline"
            label="Change Password"
            onPress={() => handleNavigation("ChangePassword")}
          />
          <MenuItem
            icon="bell-ring-outline"
            label="Notification Preferences"
            onPress={() => handleNavigation("Notifications")}
          />
          <MenuItem
            icon="help-circle-outline"
            label="Help & Support"
            onPress={() => handleNavigation("Support")}
          />
          <MenuItem
            icon="account-supervisor"
            label="Field User"
            isLast
            onPress={() => handleNavigation("field-user")}
          />
        </View>

        <View style={{ height: rs(40) }} />
      </ScrollView>
    </View>
  );
}

/* ------------------------------------------
   🔹 SUB-COMPONENTS
--------------------------------------------*/

const StatCard = ({ number, label, icon, color, bg }: any) => (
  <View style={styles.statCard}>
    <View style={[styles.statIconBox, { backgroundColor: bg }]}>
      <MaterialCommunityIcons name={icon} size={rf(20)} color={color} />
    </View>
    <View>
      <AppText weight="bold" style={styles.statNumber}>
        {number}
      </AppText>
      <AppText weight="regular" style={styles.statLabel}>
        {label}
      </AppText>
    </View>
  </View>
);

const QuickActionBtn = ({ label, icon, onPress }: any) => (
  <TouchableOpacity style={styles.actionBtn} onPress={onPress}>
    <View style={styles.actionIconCircle}>
      <MaterialCommunityIcons
        name={icon}
        size={rf(22)}
        color={COLORS.PRIMARY}
      />
    </View>
    <AppText weight="medium" style={styles.actionBtnText}>
      {label}
    </AppText>
  </TouchableOpacity>
);

const MenuItem = ({ icon, label, isLast, onPress }: any) => (
  <TouchableOpacity
    style={[styles.menuItem, isLast && styles.menuItemLast]}
    onPress={onPress}
    activeOpacity={0.7}
  >
    <View style={styles.menuItemLeft}>
      <View style={styles.menuIconBox}>
        <MaterialCommunityIcons
          name={icon}
          size={rf(20)}
          color={COLORS.TEXT_SECONDARY}
        />
      </View>
      <AppText weight="medium" style={styles.menuLabel}>
        {label}
      </AppText>
    </View>
    <Feather name="chevron-right" size={rf(20)} color={COLORS.DISABLED} />
  </TouchableOpacity>
);

/* ------------------------------------------
   🔹 STYLES (Responsive)
--------------------------------------------*/

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.BACKGROUND
  },
  scrollContent: {
    paddingHorizontal: rs(20),
    paddingBottom: rs(50)
  },

  // Header
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: rs(20),
    paddingVertical: rs(15),
    backgroundColor: COLORS.BACKGROUND
  },
  headerTitle: {
    fontSize: rf(24),
    color: COLORS.TEXT_PRIMARY
  },
  headerSubtitle: {
    fontSize: rf(14),
    color: COLORS.TEXT_SECONDARY,
    marginTop: rs(2)
  },
  logoutBtn: {
    width: rs(40),
    height: rs(40),
    borderRadius: rs(12),
    backgroundColor: COLORS.SURFACE,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: COLORS.BORDER_LIGHT
  },

  // Profile Card
  profileCard: {
    backgroundColor: COLORS.SURFACE,
    borderRadius: rs(16),
    padding: rs(16),
    marginTop: rs(10),
    marginBottom: rs(25),
    borderWidth: 1,
    borderColor: COLORS.BORDER,
    // Shadow
    shadowColor: COLORS.SHADOW,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2
  },
  profileRow: {
    flexDirection: "row",
    alignItems: "center"
  },
  avatarContainer: {
    width: rs(60),
    height: rs(60),
    borderRadius: rs(30),
    backgroundColor: COLORS.PRIMARY,
    justifyContent: "center",
    alignItems: "center",
    marginRight: rs(15)
  },
  avatarText: {
    color: COLORS.TEXT_LIGHT,
    fontSize: rf(22)
  },
  profileInfo: {
    flex: 1
  },
  storeName: {
    fontSize: rf(18),
    color: COLORS.TEXT_PRIMARY,
    marginBottom: rs(4)
  },
  warehouseLabel: {
    fontSize: rf(13),
    color: COLORS.TEXT_SECONDARY,
    marginBottom: rs(6)
  },
  statusBadge: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#DCFCE7", // Light Green
    alignSelf: "flex-start",
    paddingHorizontal: rs(8),
    paddingVertical: rs(4),
    borderRadius: rs(20)
  },
  activeDot: {
    width: rs(6),
    height: rs(6),
    borderRadius: rs(3),
    backgroundColor: COLORS.SUCCESS,
    marginRight: rs(6)
  },
  statusText: {
    fontSize: rf(11),
    color: COLORS.SUCCESS
  },

  // Section Titles
  sectionTitle: {
    fontSize: rf(16),
    color: COLORS.TEXT_PRIMARY,
    marginBottom: rs(15),
    marginLeft: rs(4)
  },

  // Stats Grid
  statsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    marginBottom: rs(25)
  },
  statCard: {
    width: "48%",
    backgroundColor: COLORS.SURFACE,
    borderRadius: rs(14),
    padding: rs(14),
    marginBottom: rs(14),
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: COLORS.BORDER_LIGHT
  },
  statIconBox: {
    width: rs(38),
    height: rs(38),
    borderRadius: rs(10),
    justifyContent: "center",
    alignItems: "center",
    marginRight: rs(10)
  },
  statNumber: {
    fontSize: rf(18),
    color: COLORS.TEXT_PRIMARY
  },
  statLabel: {
    fontSize: rf(11),
    color: COLORS.TEXT_MUTED
  },

  // Quick Actions
  quickActionsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: rs(30)
  },
  actionBtn: {
    alignItems: "center",
    width: "22%"
  },
  actionIconCircle: {
    width: rs(50),
    height: rs(50),
    borderRadius: rs(16),
    backgroundColor: COLORS.SURFACE,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: rs(8),
    borderWidth: 1,
    borderColor: COLORS.BORDER,
    shadowColor: COLORS.SHADOW,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.03,
    shadowRadius: 3,
    elevation: 2
  },
  actionBtnText: {
    fontSize: rf(11),
    color: COLORS.TEXT_SECONDARY,
    textAlign: "center"
  },

  // Menu List
  menuList: {
    backgroundColor: COLORS.SURFACE,
    borderRadius: rs(16),
    borderWidth: 1,
    borderColor: COLORS.BORDER,
    paddingHorizontal: rs(5)
  },
  menuItem: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: rs(16),
    paddingHorizontal: rs(10),
    borderBottomWidth: 1,
    borderBottomColor: COLORS.BORDER_LIGHT
  },
  menuItemLast: {
    borderBottomWidth: 0
  },
  menuItemLeft: {
    flexDirection: "row",
    alignItems: "center"
  },
  menuIconBox: {
    width: rs(32),
    height: rs(32),
    borderRadius: rs(8),
    backgroundColor: COLORS.BACKGROUND,
    justifyContent: "center",
    alignItems: "center",
    marginRight: rs(12)
  },
  menuLabel: {
    fontSize: rf(14),
    color: COLORS.TEXT_PRIMARY
  }
});
