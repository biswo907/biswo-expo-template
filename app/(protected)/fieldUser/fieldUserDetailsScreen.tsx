import { Feather } from "@expo/vector-icons";
import React, { useState } from "react";
import { FlatList, StyleSheet, TouchableOpacity, View } from "react-native";

// --- Utils & Components ---
import { AppText } from "@/src/shared/AppText";
import PageWrapper from "@/src/shared/PageWrapper";
import { rf, rs } from "@/src/utils/responsive";
import { router, useLocalSearchParams } from "expo-router";

// --- Global Constants ---
import COLORS from "@/src/constants/colors";

// --- Mock GRN History Data ---
const HISTORY_DATA = [
  {
    id: "1",
    grnNo: "GRN-9001",
    meterName: "Polyphase Meter X1",
    date: "14 Dec",
    status: "Approved"
  },
  {
    id: "2",
    grnNo: "GRN-9002",
    meterName: "Single Phase Gen-2",
    date: "14 Dec",
    status: "Pending"
  },
  {
    id: "3",
    grnNo: "GRN-9005",
    meterName: "Industrial Smart Meter",
    date: "13 Dec",
    status: "Approved"
  },
  {
    id: "4",
    grnNo: "GRN-9008",
    meterName: "Solar Net Meter",
    date: "12 Dec",
    status: "Rejected"
  },
  {
    id: "5",
    grnNo: "GRN-9012",
    meterName: "Utility Hub V2",
    date: "12 Dec",
    status: "Approved"
  },
  {
    id: "6",
    grnNo: "GRN-9014",
    meterName: "Analog Classic M",
    date: "11 Dec",
    status: "Approved"
  },
  {
    id: "7",
    grnNo: "GRN-9020",
    meterName: "3-Phase High Load",
    date: "10 Dec",
    status: "Pending"
  },
  {
    id: "8",
    grnNo: "GRN-9022",
    meterName: "Resid. Meter Type-A",
    date: "09 Dec",
    status: "Approved"
  }
];

export default function FieldUserDetailsScreen() {
  // Get User Data from Navigation
  const { item } = useLocalSearchParams();
  const parsedItem = item ? JSON.parse(item as string) : null;

  const user = parsedItem || {
    name: "Ramesh Kumar",
    role: "Senior Installer",
    allocated: 20,
    approved: 15
  };

  const [filter, setFilter] = useState("All");

  // --- Logic ---
  const getFilteredData = () => {
    if (filter === "All") return HISTORY_DATA;
    return HISTORY_DATA.filter((item) => item.status === filter);
  };

  const handleGoBack = () => {
    router.back();
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Approved":
        return {
          bg: "#DCFCE7", // Light Green
          text: COLORS.SUCCESS,
          icon: "check-circle"
        };
      case "Pending":
        return {
          bg: "#FFF7ED", // Light Orange
          text: COLORS.WARNING,
          icon: "clock"
        };
      case "Rejected":
        return {
          bg: "#FEE2E2", // Light Red
          text: COLORS.ERROR,
          icon: "x-circle"
        };
      default:
        return {
          bg: COLORS.BACKGROUND,
          text: COLORS.TEXT_SECONDARY,
          icon: "help-circle"
        };
    }
  };

  // --- Render Components ---

  const renderHeader = () => (
    <View style={styles.headerCard}>
      {/* Profile Row */}
      <View style={styles.profileRow}>
        <View style={styles.avatar}>
          <AppText weight="bold" style={styles.avatarText}>
            {user.name?.charAt(0) || "U"}
          </AppText>
        </View>
        <View style={{ flex: 1 }}>
          <AppText weight="bold" style={styles.userName}>
            {user.name}
          </AppText>
          <AppText style={styles.userRole}>{user.role}</AppText>
        </View>
      </View>

      {/* Action Buttons */}
      <View style={styles.actionRow}>
        <TouchableOpacity style={styles.actionBtn}>
          <Feather name="phone" size={rf(16)} color={COLORS.TEXT_LIGHT} />
          <AppText weight="bold" style={styles.actionBtnText}>
            Call Now
          </AppText>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.actionBtn, styles.msgBtn]}>
          <Feather
            name="message-square"
            size={rf(16)}
            color={COLORS.TEXT_PRIMARY}
          />
          <AppText
            weight="bold"
            style={[styles.actionBtnText, { color: COLORS.TEXT_PRIMARY }]}
          >
            Message
          </AppText>
        </TouchableOpacity>
      </View>

      {/* Stats Divider */}
      <View style={styles.divider} />

      {/* Summary Stats */}
      <View style={styles.statsRow}>
        <View style={styles.statItem}>
          <AppText weight="bold" style={styles.statValue}>
            {user.allocated || 0}
          </AppText>
          <AppText style={styles.statLabel}>Allocated</AppText>
        </View>
        <View style={styles.statLine} />
        <View style={styles.statItem}>
          <AppText
            weight="bold"
            style={[styles.statValue, { color: COLORS.PRIMARY }]}
          >
            {user.approved || 0}
          </AppText>
          <AppText style={styles.statLabel}>Approved</AppText>
        </View>
        <View style={styles.statLine} />
        <View style={styles.statItem}>
          <AppText
            weight="bold"
            style={[styles.statValue, { color: COLORS.WARNING }]}
          >
            {(user.allocated || 0) - (user.approved || 0)}
          </AppText>
          <AppText style={styles.statLabel}>Pending</AppText>
        </View>
      </View>
    </View>
  );

  const renderFilterTabs = () => (
    <View style={styles.tabContainer}>
      {["All", "Pending", "Approved", "Rejected"].map((tab) => {
        const isActive = filter === tab;
        return (
          <TouchableOpacity
            key={tab}
            onPress={() => setFilter(tab)}
            style={[styles.tab, isActive && styles.tabActive]}
          >
            <AppText
              weight={isActive ? "bold" : "regular"}
              style={[styles.tabText, isActive && styles.tabTextActive]}
            >
              {tab}
            </AppText>
          </TouchableOpacity>
        );
      })}
    </View>
  );

  const renderHistoryItem = ({ item }: { item: any }) => {
    const statusStyles = getStatusColor(item.status);

    return (
      <View style={styles.card}>
        <View style={styles.cardTop}>
          <View style={styles.grnBadge}>
            <AppText style={styles.grnText}>{item.grnNo}</AppText>
          </View>
          <View
            style={[styles.statusBadge, { backgroundColor: statusStyles.bg }]}
          >
            {/* @ts-ignore */}
            <Feather
              name={statusStyles.icon}
              size={rf(10)}
              color={statusStyles.text}
            />
            <AppText style={[styles.statusText, { color: statusStyles.text }]}>
              {item.status}
            </AppText>
          </View>
        </View>

        <View style={styles.cardContent}>
          <View style={styles.iconBox}>
            <Feather name="box" size={rf(18)} color={COLORS.PRIMARY} />
          </View>
          <View>
            <AppText weight="bold" style={styles.meterName}>
              {item.meterName}
            </AppText>
            <AppText style={styles.dateText}>Assigned on {item.date}</AppText>
          </View>
        </View>
      </View>
    );
  };

  return (
    <PageWrapper>
      <View style={styles.container}>
        {/* --- Top Nav --- */}
        <View style={styles.navBar}>
          <TouchableOpacity onPress={handleGoBack} style={styles.backBtn}>
            <Feather
              name="arrow-left"
              size={rf(22)}
              color={COLORS.TEXT_LIGHT}
            />
          </TouchableOpacity>
          <AppText weight="bold" style={styles.navTitle}>
            Technician Details
          </AppText>
          <View style={{ width: rs(22) }} />
        </View>

        <View style={styles.bgHeader} />

        <FlatList
          data={getFilteredData()}
          keyExtractor={(item) => item.id}
          renderItem={renderHistoryItem}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
          ListHeaderComponent={
            <>
              {renderHeader()}
              {renderFilterTabs()}
            </>
          }
          ListEmptyComponent={
            <View style={styles.emptyState}>
              <Feather name="inbox" size={rf(40)} color={COLORS.BORDER} />
              <AppText style={styles.emptyText}>No items found</AppText>
            </View>
          }
        />
      </View>
    </PageWrapper>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.BACKGROUND
  },
  // --- NAV & HEADER BACKGROUND ---
  navBar: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: rs(20),
    paddingTop: rs(15),
    paddingBottom: rs(15),
    backgroundColor: COLORS.PRIMARY,
    zIndex: 10
  },
  backBtn: {
    padding: rs(4)
  },
  navTitle: {
    fontSize: rf(18),
    color: COLORS.TEXT_LIGHT
  },
  bgHeader: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    height: rs(140),
    backgroundColor: COLORS.PRIMARY,
    borderBottomLeftRadius: rs(24),
    borderBottomRightRadius: rs(24),
    zIndex: 0
  },

  // --- HEADER CARD ---
  headerCard: {
    backgroundColor: COLORS.SURFACE,
    borderRadius: rs(16),
    padding: rs(20),
    marginTop: rs(10), // Push down to overlap green bg
    marginHorizontal: rs(20),
    marginBottom: rs(20),
    // Shadow
    shadowColor: COLORS.SHADOW,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 5
  },
  profileRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: rs(20)
  },
  avatar: {
    width: rs(50),
    height: rs(50),
    borderRadius: rs(25),
    backgroundColor: COLORS.BACKGROUND,
    justifyContent: "center",
    alignItems: "center",
    marginRight: rs(15),
    borderWidth: 2,
    borderColor: COLORS.BORDER
  },
  avatarText: {
    fontSize: rf(22),
    color: COLORS.TEXT_PRIMARY
  },
  userName: {
    fontSize: rf(18),
    color: COLORS.TEXT_PRIMARY
  },
  userRole: {
    fontSize: rf(13),
    color: COLORS.TEXT_SECONDARY
  },
  actionRow: {
    flexDirection: "row",
    gap: rs(12),
    marginBottom: rs(20)
  },
  actionBtn: {
    flex: 1,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: COLORS.PRIMARY,
    paddingVertical: rs(10),
    borderRadius: rs(10),
    gap: rs(8)
  },
  msgBtn: {
    backgroundColor: COLORS.SURFACE,
    borderWidth: 1,
    borderColor: COLORS.BORDER
  },
  actionBtnText: {
    fontSize: rf(14),
    color: COLORS.TEXT_LIGHT
  },
  divider: {
    height: 1,
    backgroundColor: COLORS.BORDER_LIGHT,
    marginBottom: rs(15)
  },
  statsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center"
  },
  statItem: {
    alignItems: "center",
    flex: 1
  },
  statLine: {
    width: 1,
    height: rs(24),
    backgroundColor: COLORS.BORDER
  },
  statValue: {
    fontSize: rf(18),
    color: COLORS.TEXT_PRIMARY
  },
  statLabel: {
    fontSize: rf(11),
    color: COLORS.TEXT_SECONDARY
  },

  // --- FILTER TABS ---
  tabContainer: {
    flexDirection: "row",
    paddingHorizontal: rs(20),
    marginBottom: rs(15),
    gap: rs(10)
  },
  tab: {
    paddingHorizontal: rs(16),
    paddingVertical: rs(8),
    borderRadius: rs(20),
    backgroundColor: COLORS.BACKGROUND,
    borderWidth: 1,
    borderColor: COLORS.BORDER
  },
  tabActive: {
    backgroundColor: COLORS.PRIMARY,
    borderColor: COLORS.PRIMARY
  },
  tabText: {
    fontSize: rf(13),
    color: COLORS.TEXT_SECONDARY
  },
  tabTextActive: {
    color: COLORS.TEXT_LIGHT
  },

  // --- LIST ---
  listContent: {
    paddingBottom: rs(40)
  },
  card: {
    backgroundColor: COLORS.SURFACE,
    marginHorizontal: rs(20),
    marginBottom: rs(12),
    borderRadius: rs(12),
    padding: rs(14),
    borderWidth: 1,
    borderColor: COLORS.BORDER_LIGHT,
    shadowColor: COLORS.SHADOW,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2
  },
  cardTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: rs(12)
  },
  grnBadge: {
    backgroundColor: COLORS.BACKGROUND,
    paddingHorizontal: rs(8),
    paddingVertical: rs(4),
    borderRadius: rs(6)
  },
  grnText: {
    fontSize: rf(11),
    color: COLORS.TEXT_SECONDARY,
    fontWeight: "600"
  },
  statusBadge: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: rs(8),
    paddingVertical: rs(4),
    borderRadius: rs(12),
    gap: rs(4)
  },
  statusText: {
    fontSize: rf(10),
    fontWeight: "bold"
  },
  cardContent: {
    flexDirection: "row",
    alignItems: "center",
    gap: rs(12)
  },
  iconBox: {
    width: rs(36),
    height: rs(36),
    borderRadius: rs(10),
    backgroundColor: COLORS.PRIMARY_LIGHT,
    justifyContent: "center",
    alignItems: "center"
  },
  meterName: {
    fontSize: rf(14),
    color: COLORS.TEXT_PRIMARY
  },
  dateText: {
    fontSize: rf(11),
    color: COLORS.TEXT_MUTED,
    marginTop: rs(2)
  },
  emptyState: {
    alignItems: "center",
    marginTop: rs(40),
    opacity: 0.5
  },
  emptyText: {
    marginTop: rs(10),
    color: COLORS.TEXT_MUTED
  }
});
