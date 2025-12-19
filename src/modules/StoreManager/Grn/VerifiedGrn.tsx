import { Feather } from "@expo/vector-icons";
import React, { useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  Modal,
  StatusBar,
  StyleSheet,
  TouchableOpacity,
  View
} from "react-native";

// --- Utils & Components ---
import { SNACKBAR_STATUS } from "@/src/constants/snackbarConstants";
import { useSnackbar } from "@/src/contexts/SnackbarContext";
import AppDropdown from "@/src/shared/AppDropdown";
import { AppText } from "@/src/shared/AppText";
import { rf, rs } from "@/src/utils/responsive";

// --- Global Constants ---
import COLORS from "@/src/constants/colors"; // Ensure this path matches your file structure

// --- Mock Data (15 Items) ---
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
  },
  {
    id: "9",
    grnNo: "GRN-9009",
    meterName: "Resid. Meter Type-A",
    verifiedBy: "Sarah Smith",
    date: "10 Dec"
  },
  {
    id: "10",
    grnNo: "GRN-9010",
    meterName: "Testing Unit D",
    verifiedBy: "Admin",
    date: "10 Dec"
  },
  {
    id: "11",
    grnNo: "GRN-9011",
    meterName: "Smart Gateway 4G",
    verifiedBy: "Mike Ross",
    date: "09 Dec"
  },
  {
    id: "12",
    grnNo: "GRN-9012",
    meterName: "Transformer Unit",
    verifiedBy: "Admin",
    date: "09 Dec"
  },
  {
    id: "13",
    grnNo: "GRN-9013",
    meterName: "Voltage Regulator",
    verifiedBy: "John Doe",
    date: "08 Dec"
  },
  {
    id: "14",
    grnNo: "GRN-9014",
    meterName: "Circuit Breaker Box",
    verifiedBy: "Admin",
    date: "08 Dec"
  },
  {
    id: "15",
    grnNo: "GRN-9015",
    meterName: "Heavy Duty Meter",
    verifiedBy: "Sarah Smith",
    date: "07 Dec"
  }
];

const USERS_LIST = [
  { id: "u1", name: "Ramesh Kumar (Installer)" },
  { id: "u2", name: "Suresh Malik (Field Tech)" },
  { id: "u3", name: "Anita Das (Store Keeper)" },
  { id: "u4", name: "Bijay Mohanty (Supervisor)" },
  { id: "u5", name: "Rahul Singh (Logistics)" },
  { id: "u6", name: "Pooja Sharma (Quality Analyst)" },
  { id: "u7", name: "Amit Verma (Electrician)" },
  { id: "u8", name: "Neha Patel (Inventory Manager)" },
  { id: "u9", name: "Sanjay Gupta (Maintenance)" },
  { id: "u10", name: "Kavita Rao (Operations Executive)" },
  { id: "u11", name: "Manoj Nayak (Warehouse Staff)" },
  { id: "u12", name: "Deepak Mishra (Network Technician)" },
  { id: "u13", name: "Sneha Iyer (Procurement)" },
  { id: "u14", name: "Vikas Choudhary (Site Engineer)" },
  { id: "u15", name: "Swati Banerjee (Admin Support)" },
  { id: "u16", name: "Arjun Mehta (Project Coordinator)" },
  { id: "u17", name: "Nikhil Joshi (Safety Officer)" },
  { id: "u18", name: "Ritu Saxena (HR Executive)" },
  { id: "u19", name: "Prakash Rout (Field Supervisor)" },
  { id: "u20", name: "Ashok Yadav (Transport In-Charge)" }
];

export default function VerifiedGrnScreen() {
  const { showSnackbar } = useSnackbar();

  // --- State ---
  const [data, setData] = useState(INITIAL_DATA);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [modalVisible, setModalVisible] = useState(false);
  const [loading, setLoading] = useState(false);

  // Dropdown Selection
  const [assignedUser, setAssignedUser] = useState<any[]>([]);

  // --- Logic ---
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

  const handleOpenAssignModal = () => {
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
      // Remove items from list
      setData((prev) => prev.filter((item) => !selectedIds.includes(item.id)));

      showSnackbar(
        `Assigned ${selectedIds.length} items to ${assignedUser[0].name}`,
        SNACKBAR_STATUS.SUCCESS
      );

      setSelectedIds([]);
      setLoading(false);
      setModalVisible(false);
    }, 1000);
  };

  // --- Render Item ---
  const renderItem = ({ item }: { item: any }) => {
    const isSelected = selectedIds.includes(item.id);

    return (
      <TouchableOpacity
        style={[
          styles.card,
          isSelected && styles.cardSelected // Active State
        ]}
        activeOpacity={0.7}
        onPress={() => toggleSelection(item.id)}
      >
        <View style={styles.cardLeft}>
          {/* Checkbox */}
          <View style={[styles.checkbox, isSelected && styles.checkboxActive]}>
            {isSelected && (
              <Feather name="check" size={rf(12)} color={COLORS.TEXT_LIGHT} />
            )}
          </View>

          <View style={{ flex: 1 }}>
            <View style={styles.titleRow}>
              <AppText weight="bold" style={styles.cardTitle} numberOfLines={1}>
                {item.meterName}
              </AppText>
              <AppText style={styles.dateText}>{item.date}</AppText>
            </View>

            <AppText style={styles.cardSubtitle}>{item.grnNo}</AppText>

            {/* Verified Badge */}
            <View style={styles.verifiedBadge}>
              <Feather name="shield" size={rf(10)} color={COLORS.PRIMARY} />
              <AppText style={styles.verifiedText}>Verified</AppText>
            </View>
          </View>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.BACKGROUND} />

      {/* --- HEADER --- */}
      <View style={styles.header}>
        <View>
          <AppText weight="bold" style={styles.headerTitle}>
            {selectedIds.length > 0
              ? `${selectedIds.length} Selected`
              : "Verified GRNs"}
          </AppText>
          <AppText style={styles.headerSub}>
            {selectedIds.length > 0
              ? "Ready for assignment"
              : "Tap items to select"}
          </AppText>
        </View>

        <View style={styles.headerActions}>
          {/* Select All Toggle */}
          <TouchableOpacity onPress={handleSelectAll} style={styles.iconBtn}>
            <Feather
              name={
                selectedIds.length === data.length ? "check-square" : "square"
              }
              size={rf(22)}
              color={COLORS.TEXT_SECONDARY}
            />
          </TouchableOpacity>

          {/* ASSIGN BUTTON */}
          {selectedIds.length > 0 && (
            <TouchableOpacity
              style={styles.assignBtnHeader}
              onPress={handleOpenAssignModal}
            >
              <AppText weight="bold" style={styles.assignBtnHeaderText}>
                Assign
              </AppText>
              <Feather
                name="arrow-right"
                size={rf(14)}
                color={COLORS.TEXT_LIGHT}
              />
            </TouchableOpacity>
          )}
        </View>
      </View>

      {/* --- LIST --- */}
      <FlatList
        data={data}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={styles.listContainer}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <Feather name="check-circle" size={rf(48)} color={COLORS.BORDER} />
            <AppText style={styles.emptyText}>
              No verified items pending
            </AppText>
          </View>
        }
      />

      {/* --- ASSIGN MODAL --- */}
      <Modal
        animationType="fade"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalCard}>
            {/* Modal Header */}
            <View style={styles.modalHeader}>
              <View style={styles.modalIconBox}>
                <Feather
                  name="user-check"
                  size={rf(20)}
                  color={COLORS.PRIMARY}
                />
              </View>
              <View style={{ flex: 1 }}>
                <AppText weight="bold" style={styles.modalTitle}>
                  Assign Items
                </AppText>
                <AppText style={styles.modalSubTitle}>
                  Assigning {selectedIds.length} verified items
                </AppText>
              </View>
              <TouchableOpacity onPress={() => setModalVisible(false)}>
                <Feather name="x" size={rf(22)} color={COLORS.TEXT_MUTED} />
              </TouchableOpacity>
            </View>

            {/* Dropdown */}
            <View style={{ marginVertical: rs(20), zIndex: 1000 }}>
              <AppDropdown
                label="Assign To User"
                placeholder="Select User..."
                data={USERS_LIST}
                single={true}
                selectedItems={assignedUser}
                onSelect={setAssignedUser}
              />
            </View>

            {/* Footer Buttons */}
            <View style={styles.modalFooter}>
              <TouchableOpacity
                style={styles.cancelBtn}
                onPress={() => setModalVisible(false)}
                disabled={loading}
              >
                <AppText style={styles.cancelBtnText}>Cancel</AppText>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.confirmBtn}
                onPress={handleConfirmAssignment}
                disabled={loading}
              >
                {loading ? (
                  <ActivityIndicator color={COLORS.TEXT_LIGHT} size="small" />
                ) : (
                  <AppText weight="bold" style={styles.confirmBtnText}>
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
    backgroundColor: COLORS.BACKGROUND
  },

  // --- HEADER ---
  header: {
    paddingHorizontal: rs(20),
    paddingVertical: rs(15),
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: COLORS.SURFACE,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.BORDER
  },
  headerTitle: {
    fontSize: rf(18),
    color: COLORS.TEXT_PRIMARY
  },
  headerSub: {
    fontSize: rf(12),
    color: COLORS.TEXT_SECONDARY
  },
  headerActions: {
    flexDirection: "row",
    alignItems: "center",
    gap: rs(15)
  },
  iconBtn: {
    padding: rs(4)
  },
  assignBtnHeader: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: COLORS.PRIMARY,
    paddingVertical: rs(8),
    paddingHorizontal: rs(16),
    borderRadius: rs(8),
    gap: rs(6),
    shadowColor: COLORS.PRIMARY,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 3
  },
  assignBtnHeaderText: {
    color: COLORS.TEXT_LIGHT,
    fontSize: rf(12)
  },

  // --- LIST ---
  listContainer: {
    padding: rs(20),
    paddingBottom: rs(120)
  },
  card: {
    backgroundColor: COLORS.SURFACE,
    padding: rs(14),
    borderRadius: rs(12),
    marginBottom: rs(12),
    borderWidth: 1,
    borderColor: COLORS.BORDER,
    // Soft Shadow
    shadowColor: COLORS.SHADOW,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1
  },
  // Selected State
  cardSelected: {
    borderColor: COLORS.PRIMARY,
    backgroundColor: COLORS.PRIMARY_LIGHT
  },
  cardLeft: {
    flexDirection: "row",
    gap: rs(12)
  },
  checkbox: {
    width: rs(20),
    height: rs(20),
    borderRadius: rs(6),
    borderWidth: 1.5,
    borderColor: COLORS.DISABLED,
    alignItems: "center",
    justifyContent: "center",
    marginTop: rs(2)
  },
  checkboxActive: {
    backgroundColor: COLORS.PRIMARY,
    borderColor: COLORS.PRIMARY
  },
  titleRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: rs(2)
  },
  cardTitle: {
    fontSize: rf(14),
    color: COLORS.TEXT_PRIMARY,
    flex: 1,
    marginRight: rs(8)
  },
  dateText: {
    fontSize: rf(11),
    color: COLORS.TEXT_MUTED
  },
  cardSubtitle: {
    fontSize: rf(12),
    color: COLORS.TEXT_SECONDARY,
    marginBottom: rs(6)
  },
  verifiedBadge: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: COLORS.PRIMARY_LIGHT,
    paddingHorizontal: rs(8),
    paddingVertical: rs(4),
    borderRadius: rs(6),
    alignSelf: "flex-start",
    gap: rs(4)
  },
  verifiedText: {
    fontSize: rf(10),
    color: COLORS.PRIMARY,
    fontWeight: "600"
  },

  // --- MODAL ---
  modalOverlay: {
    flex: 1,
    backgroundColor: COLORS.OVERLAY,
    justifyContent: "center",
    padding: rs(20)
  },
  modalCard: {
    backgroundColor: COLORS.SURFACE,
    borderRadius: rs(16),
    padding: rs(20),
    minHeight: rs(280)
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
    backgroundColor: COLORS.PRIMARY_LIGHT,
    justifyContent: "center",
    alignItems: "center",
    marginRight: rs(12)
  },
  modalTitle: {
    fontSize: rf(16),
    color: COLORS.TEXT_PRIMARY
  },
  modalSubTitle: {
    fontSize: rf(12),
    color: COLORS.TEXT_SECONDARY
  },
  modalFooter: {
    flexDirection: "row",
    justifyContent: "flex-end",
    gap: rs(12),
    marginTop: "auto"
  },
  cancelBtn: {
    paddingVertical: rs(10),
    paddingHorizontal: rs(20)
  },
  cancelBtnText: {
    color: COLORS.TEXT_SECONDARY,
    fontSize: rf(14),
    fontWeight: "600"
  },
  confirmBtn: {
    backgroundColor: COLORS.PRIMARY,
    paddingVertical: rs(10),
    paddingHorizontal: rs(24),
    borderRadius: rs(10),
    justifyContent: "center",
    alignItems: "center",
    shadowColor: COLORS.PRIMARY,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 4
  },
  confirmBtnText: {
    color: COLORS.TEXT_LIGHT,
    fontSize: rf(14),
    fontWeight: "bold"
  },
  emptyState: {
    alignItems: "center",
    marginTop: rs(50),
    opacity: 0.6
  },
  emptyText: {
    color: COLORS.PRIMARY,
    marginTop: rs(10),
    fontSize: rf(14)
  }
});
