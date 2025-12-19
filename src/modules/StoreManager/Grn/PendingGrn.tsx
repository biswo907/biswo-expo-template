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
import BarcodeScanner from "@/src/components/BarcodeScanner";
import COLORS from "@/src/constants/colors";
import { SNACKBAR_STATUS } from "@/src/constants/snackbarConstants";
import { useSnackbar } from "@/src/contexts/SnackbarContext";
import AppInput from "@/src/shared/AppInput";
import { AppText } from "@/src/shared/AppText";
import PageWrapper from "@/src/shared/PageWrapper";
import { rf, rs } from "@/src/utils/responsive";

const INITIAL_DATA = [
  {
    id: "1",
    meterName: "Polyphase Meter X1",
    serialNo: "MET-889900",
    location: "Warehouse A"
  },
  {
    id: "2",
    meterName: "Single Phase Gen-2",
    serialNo: "MET-112233",
    location: "Site B"
  },
  {
    id: "3",
    meterName: "Industrial Smart Meter",
    serialNo: "MET-445566",
    location: "Store Room 1"
  },
  {
    id: "4",
    meterName: "Digital Energy Meter Pro",
    serialNo: "MET-778899",
    location: "Factory Floor"
  },
  {
    id: "5",
    meterName: "Three Phase Smart Meter",
    serialNo: "MET-334455",
    location: "Main Panel Room"
  },
  {
    id: "6",
    meterName: "High Accuracy Meter Z5",
    serialNo: "MET-990011",
    location: "Substation A"
  },
  {
    id: "7",
    meterName: "Compact Power Meter",
    serialNo: "MET-556677",
    location: "Office Block 2"
  },
  {
    id: "8",
    meterName: "Advanced Load Meter",
    serialNo: "MET-223344",
    location: "Generator Room"
  },
  {
    id: "9",
    meterName: "Smart Grid Meter V3",
    serialNo: "MET-667788",
    location: "Control Room"
  },
  {
    id: "10",
    meterName: "Residential Meter Plus",
    serialNo: "MET-101112",
    location: "Staff Quarters"
  }
];

export default function PendingGrnScreen() {
  const { showSnackbar } = useSnackbar();

  // --- State ---
  const [search, setSearch] = useState("");
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [modalVisible, setModalVisible] = useState(false);
  const [remarks, setRemarks] = useState("");
  const [loading, setLoading] = useState(false);

  // Filtered Data based on Search
  const filteredData = INITIAL_DATA.filter((item) =>
    item.serialNo.toLowerCase().includes(search.toLowerCase())
  );

  // --- Logic ---
  const toggleSelection = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
  };

  const handleSelectAll = () => {
    if (filteredData.length === 0) return;
    if (selectedIds.length === filteredData.length) {
      setSelectedIds([]);
    } else {
      setSelectedIds(filteredData.map((item) => item.id));
    }
  };

  const handleVerifySubmit = () => {
    const payload = {
      action: "grn",
      materialIds: selectedIds,
      storeId: "STORE_001",
      remarks: remarks
    };

    setLoading(true);
    // Simulation of API Call
    setTimeout(() => {
      setLoading(false);
      setModalVisible(false);
      setSelectedIds([]);
      setRemarks("");
      showSnackbar(
        `${payload.materialIds.length} items verified successfully`,
        SNACKBAR_STATUS.SUCCESS
      );
    }, 1200);
  };

  // --- Render Item ---
  const renderItem = ({ item }: { item: any }) => {
    const isSelected = selectedIds.includes(item.id);

    return (
      <TouchableOpacity
        style={[styles.card, isSelected && styles.cardSelected]}
        activeOpacity={0.7}
        onPress={() => toggleSelection(item.id)}
      >
        <View style={styles.cardLeft}>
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
              <View style={styles.locationBadge}>
                <Feather
                  name="map-pin"
                  size={rf(10)}
                  color={COLORS.TEXT_SECONDARY}
                />
                <AppText style={styles.locationText}>{item.location}</AppText>
              </View>
            </View>
            <AppText style={styles.cardSubtitle}>
              Serial: {item.serialNo}
            </AppText>
          </View>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <PageWrapper>
      <View style={styles.container}>
        <StatusBar
          barStyle="dark-content"
          backgroundColor={COLORS.BACKGROUND}
        />

        {/* --- SEARCH & ACTIONS HEADER --- */}
        <View style={styles.headerContainer}>
          <View style={styles.searchRow}>
            <View style={{ flex: 1 }}>
              <AppInput
                placeholder="Search Serial No..."
                value={search}
                onChangeText={setSearch}
              />
            </View>
            <BarcodeScanner
              onScanSuccess={(res) => setSearch(res.data)}
              style={styles.scanBtn}
              iconSize={rf(20)}
              iconColor={COLORS.PRIMARY}
            />
          </View>

          <View style={styles.selectionRow}>
            <View>
              <AppText weight="bold" style={styles.selectionCount}>
                {selectedIds.length} Items Selected
              </AppText>
            </View>
            <TouchableOpacity
              onPress={handleSelectAll}
              style={styles.selectAllBtn}
            >
              <AppText style={styles.selectAllText}>
                {selectedIds.length > 0 &&
                selectedIds.length === filteredData.length
                  ? "Deselect All"
                  : "Select All"}
              </AppText>
              <Feather
                name={
                  selectedIds.length > 0 &&
                  selectedIds.length === filteredData.length
                    ? "check-square"
                    : "square"
                }
                size={rf(18)}
                color={COLORS.PRIMARY}
              />
            </TouchableOpacity>
          </View>
        </View>

        {/* --- LIST --- */}
        <FlatList
          data={filteredData}
          keyExtractor={(item) => item.id}
          renderItem={renderItem}
          contentContainerStyle={styles.listContainer}
          showsVerticalScrollIndicator={false}
          ListEmptyComponent={
            <View style={styles.emptyState}>
              <Feather name="search" size={rf(48)} color={COLORS.BORDER} />
              <AppText style={styles.emptyText}>No pending items found</AppText>
            </View>
          }
        />

        {/* --- FLOATING VERIFY BUTTON --- */}
        {selectedIds.length > 0 && (
          <TouchableOpacity
            style={styles.floatingVerifyBtn}
            onPress={() => setModalVisible(true)}
          >
            <AppText weight="bold" style={styles.verifyBtnText}>
              Verify Selected ({selectedIds.length})
            </AppText>
            <Feather
              name="arrow-right"
              size={rf(18)}
              color={COLORS.TEXT_LIGHT}
            />
          </TouchableOpacity>
        )}

        {/* --- VERIFICATION MODAL --- */}
        <Modal animationType="fade" transparent visible={modalVisible}>
          <View style={styles.modalOverlay}>
            <View style={styles.modalCard}>
              <View style={styles.modalHeader}>
                <View style={styles.modalIconBox}>
                  <Feather
                    name="file-text"
                    size={rf(20)}
                    color={COLORS.PRIMARY}
                  />
                </View>
                <View style={{ flex: 1 }}>
                  <AppText weight="bold" style={styles.modalTitle}>
                    Verification
                  </AppText>
                  <AppText style={styles.modalSubTitle}>
                    Confirm GRN for {selectedIds.length} items
                  </AppText>
                </View>
                <TouchableOpacity onPress={() => setModalVisible(false)}>
                  <Feather name="x" size={rf(22)} color={COLORS.TEXT_MUTED} />
                </TouchableOpacity>
              </View>

              <View style={{ marginVertical: rs(15) }}>
                <AppInput
                  label="Remarks (Optional)"
                  placeholder="Enter verification notes..."
                  value={remarks}
                  onChangeText={setRemarks}
                  multiline
                />
              </View>

              <View style={styles.modalFooter}>
                <TouchableOpacity
                  style={styles.cancelBtn}
                  onPress={() => setModalVisible(false)}
                >
                  <AppText style={styles.cancelBtnText}>Cancel</AppText>
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.confirmBtn}
                  onPress={handleVerifySubmit}
                  disabled={loading}
                >
                  {loading ? (
                    <ActivityIndicator color={COLORS.TEXT_LIGHT} size="small" />
                  ) : (
                    <AppText weight="bold" style={styles.confirmBtnText}>
                      Confirm GRN
                    </AppText>
                  )}
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </Modal>
      </View>
    </PageWrapper>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.BACKGROUND },
  headerContainer: {
    backgroundColor: COLORS.SURFACE,
    paddingHorizontal: rs(20),
    paddingBottom: rs(15),
    borderBottomWidth: 1,
    borderBottomColor: COLORS.BORDER
  },
  searchRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: rs(10),
    marginTop: rs(10)
  },
  scanBtn: {
    backgroundColor: COLORS.PRIMARY_LIGHT,
    height: rs(50),
    width: rs(50),
    borderRadius: rs(10),
    justifyContent: "center",
    alignItems: "center",
    marginTop: rs(5)
  },
  selectionRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: rs(15)
  },
  selectionCount: { fontSize: rf(14), color: COLORS.TEXT_PRIMARY },
  selectAllBtn: { flexDirection: "row", alignItems: "center", gap: rs(6) },
  selectAllText: { fontSize: rf(12), color: COLORS.PRIMARY, fontWeight: "600" },

  listContainer: { padding: rs(20), paddingBottom: rs(120) },
  card: {
    backgroundColor: COLORS.SURFACE,
    padding: rs(14),
    borderRadius: rs(12),
    marginBottom: rs(12),
    borderWidth: 1,
    borderColor: COLORS.BORDER
  },
  cardSelected: {
    borderColor: COLORS.PRIMARY,
    backgroundColor: COLORS.PRIMARY_LIGHT
  },
  cardLeft: { flexDirection: "row", gap: rs(12), alignItems: "center" },
  checkbox: {
    width: rs(22),
    height: rs(22),
    borderRadius: rs(6),
    borderWidth: 2,
    borderColor: COLORS.DISABLED,
    alignItems: "center",
    justifyContent: "center"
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
  cardTitle: { fontSize: rf(14), color: COLORS.TEXT_PRIMARY, flex: 1 },
  cardSubtitle: { fontSize: rf(12), color: COLORS.TEXT_SECONDARY },
  locationBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: rs(4),
    backgroundColor: COLORS.BACKGROUND,
    padding: rs(4),
    borderRadius: rs(4)
  },
  locationText: { fontSize: rf(11), color: COLORS.TEXT_SECONDARY },

  floatingVerifyBtn: {
    position: "absolute",
    bottom: rs(30),
    left: rs(20),
    right: rs(20),
    backgroundColor: COLORS.PRIMARY,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    padding: rs(16),
    borderRadius: rs(12),
    gap: rs(10),
    elevation: 8,
    shadowColor: COLORS.PRIMARY,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8
  },
  verifyBtnText: { color: COLORS.TEXT_LIGHT, fontSize: rf(16) },

  modalOverlay: {
    flex: 1,
    backgroundColor: COLORS.OVERLAY,
    justifyContent: "center",
    padding: rs(20)
  },
  modalCard: {
    backgroundColor: COLORS.SURFACE,
    borderRadius: rs(16),
    padding: rs(20)
  },
  modalHeader: { flexDirection: "row", alignItems: "center" },
  modalIconBox: {
    width: rs(40),
    height: rs(40),
    borderRadius: rs(12),
    backgroundColor: COLORS.PRIMARY_LIGHT,
    justifyContent: "center",
    alignItems: "center",
    marginRight: rs(12)
  },
  modalTitle: { fontSize: rf(16), color: COLORS.TEXT_PRIMARY },
  modalSubTitle: { fontSize: rf(12), color: COLORS.TEXT_SECONDARY },
  modalFooter: {
    flexDirection: "row",
    justifyContent: "flex-end",
    gap: rs(12),
    marginTop: rs(10)
  },
  cancelBtn: { paddingVertical: rs(10), paddingHorizontal: rs(20) },
  cancelBtnText: { color: COLORS.TEXT_SECONDARY, fontWeight: "600" },
  confirmBtn: {
    backgroundColor: COLORS.PRIMARY,
    paddingVertical: rs(10),
    paddingHorizontal: rs(24),
    borderRadius: rs(10)
  },
  confirmBtnText: { color: COLORS.TEXT_LIGHT, fontWeight: "bold" },
  emptyState: { alignItems: "center", marginTop: rs(50), opacity: 0.5 },
  emptyText: { marginTop: rs(10), fontSize: rf(14) }
});
