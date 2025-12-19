import { Feather } from "@expo/vector-icons";
import React, { useState } from "react";
import {
  ActivityIndicator,
  Modal,
  ScrollView,
  StatusBar,
  StyleSheet,
  TouchableOpacity,
  View
} from "react-native";

// --- Custom Components & Utils ---
import { SNACKBAR_STATUS } from "@/src/constants/snackbarConstants";
import { useSnackbar } from "@/src/contexts/SnackbarContext";
import AppDropdown from "@/src/shared/AppDropdown";
import { AppText } from "@/src/shared/AppText";
import { rf, rs } from "@/src/utils/responsive";

// --- THEME CONSTANTS ---
const COLORS = {
  VERIFIED: {
    primary: "#16A34A", // Green
    light: "#DCFCE7",
    bg: "#F0FDF4",
    border: "#22C55E"
  },
  PENDING: {
    primary: "#EA580C", // Orange
    light: "#FFEDD5"
  },
  ASSIGNED: {
    primary: "#2563EB", // Blue
    light: "#DBEAFE"
  },
  TEXT: {
    dark: "#1F2937",
    grey: "#6B7280"
  },
  BG: "#F8FAFC"
};

// --- MOCK DATA ---
const SUMMARY_STATS = {
  pending: 12,
  verified: 15,
  assigned: 45
};

const INITIAL_DATA = [
  {
    id: "1",
    grnNo: "GRN-9001",
    meterName: "Polyphase Meter X1",
    verifiedBy: "Admin",
    date: "14 Dec"
  },
  {
    id: "2",
    grnNo: "GRN-9002",
    meterName: "Single Phase Gen-2",
    verifiedBy: "John Doe",
    date: "14 Dec"
  },
  {
    id: "3",
    grnNo: "GRN-9003",
    meterName: "Industrial Smart Meter",
    verifiedBy: "Admin",
    date: "13 Dec"
  },
  {
    id: "4",
    grnNo: "GRN-9004",
    meterName: "Solar Net Meter",
    verifiedBy: "Sarah Smith",
    date: "13 Dec"
  },
  {
    id: "5",
    grnNo: "GRN-9005",
    meterName: "Prepaid Meter Logic",
    verifiedBy: "Admin",
    date: "12 Dec"
  },
  {
    id: "6",
    grnNo: "GRN-9006",
    meterName: "Utility Hub V2",
    verifiedBy: "Mike Ross",
    date: "12 Dec"
  },
  {
    id: "7",
    grnNo: "GRN-9007",
    meterName: "Analog Classic M",
    verifiedBy: "Admin",
    date: "11 Dec"
  },
  {
    id: "8",
    grnNo: "GRN-9008",
    meterName: "3-Phase High Load",
    verifiedBy: "John Doe",
    date: "11 Dec"
  }
];

const USERS_LIST = [
  { id: "u1", name: "Ramesh Kumar (Installer)" },
  { id: "u2", name: "Suresh Malik (Field Tech)" },
  { id: "u3", name: "Anita Das (Store Keeper)" }
];

export default function StoreManagerDashboard() {
  const { showSnackbar } = useSnackbar();

  // --- State ---
  const [data, setData] = useState(INITIAL_DATA);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [modalVisible, setModalVisible] = useState(false);
  const [loading, setLoading] = useState(false);
  const [assignedUser, setAssignedUser] = useState<any[]>([]);

  // --- Handlers ---
  const toggleSelection = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
  };

  const handleSelectAll = () => {
    if (selectedIds.length === data.length) {
      setSelectedIds([]);
    } else {
      setSelectedIds(data.map((item) => item.id));
    }
  };

  const handleAssignAction = () => {
    setAssignedUser([]);
    setModalVisible(true);
  };

  const handleConfirmAssignment = () => {
    if (assignedUser.length === 0) {
      showSnackbar("Please select a user", SNACKBAR_STATUS.ERROR);
      return;
    }

    setLoading(true);
    setTimeout(() => {
      // Update List (Remove assigned items)
      setData((prev) => prev.filter((item) => !selectedIds?.includes(item.id)));

      showSnackbar(
        `Successfully assigned ${selectedIds.length} items`,
        SNACKBAR_STATUS.SUCCESS
      );

      setSelectedIds([]);
      setLoading(false);
      setModalVisible(false);
    }, 1000);
  };

  // --- Render Components ---

  const renderSummaryCard = (
    title: string,
    count: number,
    colorObj: any,
    icon: any
  ) => (
    <View style={styles.statCard}>
      <View style={[styles.statIconBox, { backgroundColor: colorObj.light }]}>
        <Feather name={icon} size={rf(18)} color={colorObj.primary} />
      </View>
      <View>
        <AppText style={styles.statCount}>{count}</AppText>
        <AppText style={styles.statTitle}>{title}</AppText>
      </View>
    </View>
  );

  const renderItem = ({ item }: { item: any }) => {
    const isSelected = selectedIds.includes(item.id);
    return (
      <TouchableOpacity
        style={[styles.card, isSelected && styles.cardSelected]}
        activeOpacity={0.7}
        onPress={() => toggleSelection(item.id)}
      >
        <View style={styles.cardInner}>
          {/* Checkbox */}
          <View style={[styles.checkbox, isSelected && styles.checkboxActive]}>
            {isSelected && <Feather name="check" size={rf(12)} color="#FFF" />}
          </View>

          {/* Content */}
          <View style={{ flex: 1 }}>
            <View style={styles.rowBetween}>
              <AppText weight="bold" style={styles.itemTitle}>
                {item.meterName}
              </AppText>
              <AppText style={styles.itemDate}>{item.date}</AppText>
            </View>
            <AppText style={styles.itemSubtitle}>{item.grnNo}</AppText>

            <View style={styles.verifiedTag}>
              <Feather
                name="shield"
                size={rf(10)}
                color={COLORS.VERIFIED.primary}
              />
              <AppText style={styles.verifiedTagText}>
                Verified by {item.verifiedBy}
              </AppText>
            </View>
          </View>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFF" />

      {/* --- DASHBOARD HEADER --- */}
      <View style={styles.mainHeader}>
        <View>
          <AppText weight="bold" style={styles.headerTitle}>
            GRN Dashboard
          </AppText>
          <AppText style={styles.headerSub}>Store Management Overview</AppText>
        </View>
        <View style={styles.profileIcon}>
          <Feather name="user" size={rf(18)} color="#6B7280" />
        </View>
      </View>

      <ScrollView
        stickyHeaderIndices={[1]}
        showsVerticalScrollIndicator={false}
      >
        {/* --- SUMMARY STATS --- */}
        <View style={styles.statsContainer}>
          {renderSummaryCard(
            "Pending",
            SUMMARY_STATS.pending,
            COLORS.PENDING,
            "clock"
          )}
          {renderSummaryCard(
            "Verified",
            data.length,
            COLORS.VERIFIED,
            "check-circle"
          )}
          {renderSummaryCard(
            "Assigned",
            SUMMARY_STATS.assigned,
            COLORS.ASSIGNED,
            "truck"
          )}
        </View>

        {/* --- LIST SECTION HEADER (Sticky) --- */}
        <View style={styles.sectionHeader}>
          <View style={styles.sectionTitleRow}>
            <AppText weight="bold" style={styles.sectionTitle}>
              {selectedIds.length > 0
                ? `${selectedIds.length} Selected`
                : "Verified List"}
            </AppText>
            {selectedIds.length === 0 && (
              <View style={styles.badge}>
                <AppText style={styles.badgeText}>{data.length}</AppText>
              </View>
            )}
          </View>

          <View style={styles.actionRow}>
            {/* Select All */}
            <TouchableOpacity onPress={handleSelectAll} style={styles.iconBtn}>
              <Feather
                name={
                  selectedIds.length === data.length && data.length > 0
                    ? "check-square"
                    : "square"
                }
                size={rf(20)}
                color={COLORS.TEXT.grey}
              />
            </TouchableOpacity>

            {/* Assign Button (Visible only when selected) */}
            {selectedIds.length > 0 && (
              <TouchableOpacity
                style={styles.assignBtn}
                onPress={handleAssignAction}
              >
                <AppText weight="bold" style={styles.assignBtnText}>
                  Assign
                </AppText>
                <Feather name="arrow-right" size={rf(14)} color="#FFF" />
              </TouchableOpacity>
            )}
          </View>
        </View>

        {/* --- LIST CONTENT --- */}
        <View style={styles.listWrapper}>
          {data.map((item) => (
            <View key={item.id}>{renderItem({ item })}</View>
          ))}

          {data.length === 0 && (
            <View style={styles.emptyState}>
              <Feather
                name="check-circle"
                size={rf(40)}
                color={COLORS.TEXT.grey}
              />
              <AppText style={styles.emptyText}>
                No verified items to assign.
              </AppText>
            </View>
          )}
        </View>
      </ScrollView>

      {/* --- ASSIGN MODAL --- */}
      <Modal
        animationType="fade"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalCard}>
            <View style={styles.modalHeader}>
              <View style={styles.modalIconBox}>
                <Feather
                  name="user-plus"
                  size={rf(20)}
                  color={COLORS.VERIFIED.primary}
                />
              </View>
              <View style={{ flex: 1 }}>
                <AppText weight="bold" style={styles.modalTitle}>
                  Assign Stock
                </AppText>
                <AppText style={styles.modalSub}>
                  Assigning {selectedIds.length} items to field staff
                </AppText>
              </View>
              <TouchableOpacity onPress={() => setModalVisible(false)}>
                <Feather name="x" size={rf(20)} color={COLORS.TEXT.grey} />
              </TouchableOpacity>
            </View>

            <View style={{ marginVertical: rs(20), zIndex: 10 }}>
              <AppDropdown
                label="Select Staff Member"
                placeholder="Search user..."
                data={USERS_LIST}
                selectedItems={assignedUser}
                onSelect={setAssignedUser}
                single={true}
              />
            </View>

            <View style={styles.modalFooter}>
              <TouchableOpacity
                style={styles.cancelBtn}
                onPress={() => setModalVisible(false)}
              >
                <AppText style={styles.cancelText}>Cancel</AppText>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.confirmBtn}
                onPress={handleConfirmAssignment}
                disabled={loading}
              >
                {loading ? (
                  <ActivityIndicator color="#FFF" size="small" />
                ) : (
                  <AppText weight="bold" style={styles.confirmText}>
                    Confirm
                  </AppText>
                )}
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.BG
  },

  // --- MAIN HEADER ---
  mainHeader: {
    paddingHorizontal: rs(20),
    paddingTop: rs(15),
    paddingBottom: rs(15),
    backgroundColor: "#FFF",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center"
  },
  headerTitle: {
    fontSize: rf(20),
    color: COLORS.TEXT.dark
  },
  headerSub: {
    fontSize: rf(12),
    color: COLORS.TEXT.grey
  },
  profileIcon: {
    width: rs(36),
    height: rs(36),
    borderRadius: rs(18),
    backgroundColor: "#F3F4F6",
    justifyContent: "center",
    alignItems: "center"
  },

  // --- STATS CARDS ---
  statsContainer: {
    flexDirection: "row",
    paddingHorizontal: rs(20),
    paddingVertical: rs(20),
    justifyContent: "space-between",
    gap: rs(10)
  },
  statCard: {
    flex: 1,
    backgroundColor: "#FFF",
    borderRadius: rs(12),
    padding: rs(12),
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
    alignItems: "flex-start"
  },
  statIconBox: {
    padding: rs(8),
    borderRadius: rs(8),
    marginBottom: rs(8)
  },
  statCount: {
    fontSize: rf(18),
    fontWeight: "bold",
    color: COLORS.TEXT.dark
  },
  statTitle: {
    fontSize: rf(11),
    color: COLORS.TEXT.grey,
    marginTop: rs(2)
  },

  // --- SECTION HEADER (STICKY) ---
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: rs(20),
    paddingVertical: rs(12),
    backgroundColor: COLORS.BG, // Match background to blend or #FFF to stand out
    zIndex: 1
  },
  sectionTitleRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: rs(8)
  },
  sectionTitle: {
    fontSize: rf(16),
    color: COLORS.TEXT.dark
  },
  badge: {
    backgroundColor: COLORS.VERIFIED.primary,
    paddingHorizontal: rs(6),
    paddingVertical: rs(2),
    borderRadius: rs(10)
  },
  badgeText: {
    fontSize: rf(10),
    color: "#FFF",
    fontWeight: "bold"
  },
  actionRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: rs(10)
  },
  iconBtn: {
    padding: rs(4)
  },
  assignBtn: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: COLORS.VERIFIED.primary,
    paddingVertical: rs(6),
    paddingHorizontal: rs(12),
    borderRadius: rs(8),
    gap: rs(4),
    elevation: 2
  },
  assignBtnText: {
    color: "#FFF",
    fontSize: rf(12)
  },

  // --- LIST ITEM ---
  listWrapper: {
    paddingHorizontal: rs(20),
    paddingBottom: rs(40)
  },
  card: {
    backgroundColor: "#FFF",
    borderRadius: rs(12),
    padding: rs(14),
    marginBottom: rs(12),
    borderWidth: 1,
    borderColor: "transparent",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.03,
    shadowRadius: 2,
    elevation: 1
  },
  cardSelected: {
    borderColor: COLORS.VERIFIED.border,
    backgroundColor: COLORS.VERIFIED.bg
  },
  cardInner: {
    flexDirection: "row",
    gap: rs(12)
  },
  checkbox: {
    width: rs(20),
    height: rs(20),
    borderRadius: rs(6),
    borderWidth: 1.5,
    borderColor: "#D1D5DB",
    alignItems: "center",
    justifyContent: "center",
    marginTop: rs(2)
  },
  checkboxActive: {
    backgroundColor: COLORS.VERIFIED.primary,
    borderColor: COLORS.VERIFIED.primary
  },
  rowBetween: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center"
  },
  itemTitle: {
    fontSize: rf(14),
    color: COLORS.TEXT.dark,
    flex: 1,
    marginRight: rs(8)
  },
  itemDate: {
    fontSize: rf(11),
    color: "#9CA3AF"
  },
  itemSubtitle: {
    fontSize: rf(12),
    color: COLORS.TEXT.grey,
    marginTop: rs(2),
    marginBottom: rs(6)
  },
  verifiedTag: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: COLORS.VERIFIED.light,
    alignSelf: "flex-start",
    paddingHorizontal: rs(8),
    paddingVertical: rs(4),
    borderRadius: rs(6),
    gap: rs(4)
  },
  verifiedTagText: {
    fontSize: rf(10),
    color: "#166534",
    fontWeight: "600"
  },
  emptyState: {
    alignItems: "center",
    marginTop: rs(40),
    opacity: 0.5
  },
  emptyText: {
    marginTop: rs(10),
    color: COLORS.TEXT.grey,
    fontSize: rf(14)
  },

  // --- MODAL ---
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "center",
    padding: rs(24)
  },
  modalCard: {
    backgroundColor: "#FFF",
    borderRadius: rs(16),
    padding: rs(20),
    minHeight: rs(250)
  },
  modalHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: rs(10)
  },
  modalIconBox: {
    width: rs(40),
    height: rs(40),
    borderRadius: rs(12),
    backgroundColor: COLORS.VERIFIED.light,
    justifyContent: "center",
    alignItems: "center",
    marginRight: rs(12)
  },
  modalTitle: {
    fontSize: rf(16),
    color: COLORS.TEXT.dark
  },
  modalSub: {
    fontSize: rf(12),
    color: COLORS.TEXT.grey
  },
  modalFooter: {
    marginTop: "auto",
    flexDirection: "row",
    justifyContent: "flex-end",
    gap: rs(12)
  },
  cancelBtn: {
    paddingVertical: rs(10),
    paddingHorizontal: rs(16)
  },
  cancelText: {
    color: COLORS.TEXT.grey,
    fontSize: rf(14),
    fontWeight: "600"
  },
  confirmBtn: {
    backgroundColor: COLORS.VERIFIED.primary,
    paddingVertical: rs(10),
    paddingHorizontal: rs(24),
    borderRadius: rs(10),
    justifyContent: "center",
    alignItems: "center"
  },
  confirmText: {
    color: "#FFF",
    fontSize: rf(14),
    fontWeight: "bold"
  }
});
