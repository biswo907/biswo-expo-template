import { Feather } from "@expo/vector-icons";
import { router } from "expo-router";
import React, { useState } from "react";
import {
  FlatList,
  StatusBar,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  View
} from "react-native";

// --- Utils & Components ---
import { AppText } from "@/src/shared/AppText";
import { rf, rs } from "@/src/utils/responsive";

// --- Global Constants ---
import COLORS from "@/src/constants/colors";

const ALLOCATED_DATA = [
  {
    id: "1",
    grnNo: "GRN-9001",
    meterName: "Polyphase Meter X1",
    assignedTo: "Ramesh Kumar",
    userRole: "Installer",
    assignedDate: "14 Dec, 10:30 AM",
    status: "PENDING_ACKNOWLEDGE"
  },
  {
    id: "2",
    grnNo: "GRN-9002",
    meterName: "Single Phase Gen-2",
    assignedTo: "Suresh Malik",
    userRole: "Field Tech",
    assignedDate: "14 Dec, 09:15 AM",
    status: "ACKNOWLEDGED"
  },
  {
    id: "3",
    grnNo: "GRN-9005",
    meterName: "Prepaid Meter Logic",
    assignedTo: "Rahul Singh",
    userRole: "Logistics",
    assignedDate: "13 Dec, 04:00 PM",
    status: "PENDING_ACKNOWLEDGE"
  },
  {
    id: "4",
    grnNo: "GRN-9008",
    meterName: "3-Phase High Load",
    assignedTo: "Ramesh Kumar",
    userRole: "Installer",
    assignedDate: "12 Dec, 02:30 PM",
    status: "ACKNOWLEDGED"
  }
];

export default function AllocatedGrnScreen() {
  const [searchQuery, setSearchQuery] = useState("");

  const filteredData = ALLOCATED_DATA.filter(
    (item) =>
      item.assignedTo.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.grnNo.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const renderStatusBadge = (status: string) => {
    const isPending = status === "PENDING_ACKNOWLEDGE";
    const badgeBg = isPending ? "#FFF7ED" : "#F0FDF4";
    const badgeColor = isPending ? "#F97316" : "#22C55E";

    return (
      <View style={[styles.statusBadge, { backgroundColor: badgeBg }]}>
        <View style={[styles.dot, { backgroundColor: badgeColor }]} />
        <AppText style={[styles.statusText, { color: badgeColor }]}>
          {isPending ? "Pending Ack" : "Acknowledged"}
        </AppText>
      </View>
    );
  };

  const renderItem = ({ item }: { item: any }) => (
    <TouchableOpacity
      style={styles.card}
      activeOpacity={0.8}
      onPress={() =>
        router.push({
          pathname: "/(protected)/grnDetailsScreen",
          params: { item: JSON.stringify(item) }
        })
      }
    >
      {/* Header Row */}
      <View style={styles.cardHeader}>
        <View style={styles.meterInfo}>
          <View style={styles.iconContainer}>
            <Feather name="box" size={rf(16)} color={COLORS.PRIMARY} />
          </View>
          <View>
            <AppText weight="bold" style={styles.meterTitle}>
              {item.meterName}
            </AppText>
            <AppText style={styles.grnNo}>{item.grnNo}</AppText>
          </View>
        </View>
        {renderStatusBadge(item.status)}
      </View>

      <View style={styles.divider} />

      {/* Footer Info */}
      <View style={styles.cardFooter}>
        <View style={styles.footerItem}>
          <AppText style={styles.label}>ASSIGNED TO</AppText>
          <View style={styles.userWrapper}>
            <AppText weight="bold" style={styles.userName}>
              {item.assignedTo}
            </AppText>
            <View style={styles.roleTag}>
              <AppText style={styles.roleText}>{item.userRole}</AppText>
            </View>
          </View>
        </View>

        <View style={[styles.footerItem, { alignItems: "flex-end" }]}>
          <AppText style={styles.label}>ASSIGNED ON</AppText>
          <AppText style={styles.dateText}>{item.assignedDate}</AppText>
        </View>
      </View>

      <Feather
        name="chevron-right"
        size={rf(18)}
        color={COLORS.BORDER}
        style={styles.chevron}
      />
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />

      {/* Dynamic Header */}
      <View style={styles.header}>
        <View>
          <AppText weight="bold" style={styles.headerTitle}>
            Allocated Stock
          </AppText>
          <AppText style={styles.headerSub}>
            Manage your warehouse distributions
          </AppText>
        </View>
        <TouchableOpacity style={styles.filterBtn}>
          <Feather name="sliders" size={rf(18)} color={COLORS.PRIMARY} />
        </TouchableOpacity>
      </View>

      {/* Modern Search */}
      <View style={styles.searchSection}>
        <View style={styles.searchBar}>
          <Feather name="search" size={rf(18)} color={COLORS.TEXT_MUTED} />
          <TextInput
            placeholder="Search by name, GRN..."
            style={styles.input}
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>
      </View>

      <FlatList
        data={filteredData}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Feather name="package" size={rf(50)} color={COLORS.BORDER} />
            <AppText style={styles.emptyText}>No assignments found</AppText>
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.BACKGROUND },
  header: {
    backgroundColor: "#FFF",
    paddingHorizontal: rs(20),
    paddingTop: rs(20),
    paddingBottom: rs(15),
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center"
  },
  headerTitle: { fontSize: rf(22), color: COLORS.TEXT_DARK },
  headerSub: { fontSize: rf(13), color: COLORS.TEXT_SECONDARY },
  filterBtn: {
    width: rs(40),
    height: rs(40),
    borderRadius: 10,
    backgroundColor: COLORS.PRIMARY_LIGHT,
    justifyContent: "center",
    alignItems: "center"
  },

  searchSection: {
    padding: rs(20),
    backgroundColor: "#FFF",
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
    elevation: 2
  },
  searchBar: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F1F5F9",
    paddingHorizontal: rs(15),
    borderRadius: 15,
    height: rs(50)
  },
  input: {
    flex: 1,
    marginLeft: rs(10),
    fontSize: rf(14),
    color: COLORS.TEXT_DARK
  },

  list: { padding: rs(20), paddingBottom: rs(100) },
  card: {
    backgroundColor: "#FFF",
    borderRadius: 20,
    padding: rs(18),
    marginBottom: rs(16),
    elevation: 3,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 10,
    borderWidth: 1,
    borderColor: "#F1F5F9"
  },
  cardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start"
  },
  meterInfo: { flexDirection: "row", gap: rs(12), flex: 1 },
  iconContainer: {
    width: rs(40),
    height: rs(40),
    borderRadius: 12,
    backgroundColor: COLORS.PRIMARY_LIGHT,
    justifyContent: "center",
    alignItems: "center"
  },
  meterTitle: { fontSize: rf(15), color: COLORS.TEXT_DARK, marginBottom: 2 },
  grnNo: { fontSize: rf(12), color: COLORS.PRIMARY, fontWeight: "600" },

  statusBadge: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 20,
    gap: 6
  },
  dot: { width: 6, height: 6, borderRadius: 3 },
  statusText: { fontSize: rf(11), fontWeight: "700" },

  divider: { height: 1, backgroundColor: "#F1F5F9", marginVertical: rs(15) },

  cardFooter: { flexDirection: "row", justifyContent: "space-between" },
  label: {
    fontSize: rf(9),
    color: COLORS.TEXT_MUTED,
    letterSpacing: 0.5,
    marginBottom: 4
  },
  userWrapper: { flexDirection: "row", alignItems: "center", gap: 6 },
  userName: { fontSize: rf(13), color: COLORS.TEXT_DARK },
  roleTag: {
    backgroundColor: "#F1F5F9",
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4
  },
  roleText: { fontSize: rf(10), color: COLORS.TEXT_SECONDARY },
  dateText: { fontSize: rf(12), color: COLORS.TEXT_DARK, fontWeight: "500" },

  chevron: { position: "absolute", right: 10, bottom: 45, opacity: 0.3 },

  empty: { alignItems: "center", marginTop: rs(100) },
  emptyText: { marginTop: 10, color: COLORS.TEXT_MUTED, fontSize: rf(14) }
});
