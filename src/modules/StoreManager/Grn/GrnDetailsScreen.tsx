import { Feather } from "@expo/vector-icons";
import { router, useLocalSearchParams } from "expo-router";
import React from "react";
import {
  Platform,
  ScrollView,
  StatusBar,
  StyleSheet,
  TouchableOpacity,
  View
} from "react-native";

// --- Utils & Components ---
import { AppText } from "@/src/shared/AppText";
import PageWrapper from "@/src/shared/PageWrapper";
import { rf, rs } from "@/src/utils/responsive";

// --- Global Constants ---
import COLORS from "@/src/constants/colors";

export default function GrnDetailsScreen() {
  const { item } = useLocalSearchParams();

  const parsedItem = item ? JSON.parse(item as string) : null;

  // Fallback data if no params passed
  const data = parsedItem || {
    id: "1",
    grnNo: "GRN-9001",
    meterName: "Polyphase Meter X1",
    serialNo: "MET-889900",
    assignedTo: "Ramesh Kumar",
    userRole: "Installer",
    assignedDate: "14 Dec, 10:30 AM",
    status: "PENDING_ACKNOWLEDGE",
    location: "Warehouse A (Zone 2)"
  };

  const isPending = data.status === "PENDING_ACKNOWLEDGE";

  // --- Handlers ---
  const handleCall = () => {
    // Example call logic
    console.log("Calling user...");
  };

  const handleGoBack = () => {
    router.back();
  };

  // --- Render Components ---

  // 1. Status Banner
  const renderStatusBanner = () => {
    // Specific light backgrounds for status states
    const bg = isPending ? "#FFF7ED" : "#ECFDF5";
    const color = isPending ? COLORS.WARNING : COLORS.SUCCESS;
    const icon = isPending ? "clock" : "check-circle";
    const text = isPending
      ? "Waiting for Acknowledgement"
      : "Acknowledged by User";

    return (
      <View
        style={[
          styles.statusBanner,
          {
            backgroundColor: bg,
            borderColor: isPending ? "#FED7AA" : "#A7F3D0"
          }
        ]}
      >
        <Feather name={icon} size={rf(18)} color={color} />
        <AppText
          weight="bold"
          style={[styles.statusBannerText, { color: color }]}
        >
          {text}
        </AppText>
      </View>
    );
  };

  // 2. Timeline Item
  const renderTimelineStep = (
    title: string,
    date: string,
    active: boolean,
    isLast = false
  ) => (
    <View style={styles.stepRow}>
      <View style={styles.stepLeft}>
        {/* Dot */}
        <View
          style={[
            styles.dot,
            active
              ? {
                  backgroundColor: COLORS.PRIMARY,
                  borderColor: COLORS.PRIMARY_LIGHT
                }
              : { backgroundColor: COLORS.BORDER }
          ]}
        />
        {/* Connecting Line */}
        {!isLast && (
          <View
            style={[styles.line, active && { backgroundColor: COLORS.PRIMARY }]}
          />
        )}
      </View>
      <View style={styles.stepRight}>
        <AppText
          weight={active ? "bold" : "regular"}
          style={[
            styles.stepTitle,
            active
              ? { color: COLORS.TEXT_PRIMARY }
              : { color: COLORS.TEXT_SECONDARY }
          ]}
        >
          {title}
        </AppText>
        <AppText style={styles.stepDate}>{date}</AppText>
      </View>
    </View>
  );

  return (
    <PageWrapper>
      <View style={styles.container}>
        <StatusBar barStyle="dark-content" backgroundColor={COLORS.SURFACE} />

        {/* --- HEADER --- */}
        <View style={styles.header}>
          <TouchableOpacity onPress={handleGoBack} style={styles.backBtn}>
            <Feather
              name="arrow-left"
              size={rf(20)}
              color={COLORS.TEXT_PRIMARY}
            />
          </TouchableOpacity>
          <AppText weight="bold" style={styles.headerTitle}>
            GRN Details
          </AppText>
          <View style={{ width: rs(30) }} />
        </View>

        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {/* GRN ID & Status */}
          <View style={styles.topSection}>
            <View style={styles.grnBadge}>
              <AppText style={styles.grnText}>{data.grnNo}</AppText>
            </View>
            {renderStatusBanner()}
          </View>

          {/* --- PRODUCT CARD --- */}
          <View style={styles.sectionCard}>
            <View style={styles.cardHeaderRow}>
              <AppText style={styles.sectionLabel}>ITEM DETAILS</AppText>
              <Feather name="info" size={rf(14)} color={COLORS.TEXT_MUTED} />
            </View>

            <View style={styles.row}>
              <View style={styles.iconBox}>
                <Feather name="box" size={rf(24)} color={COLORS.PRIMARY} />
              </View>
              <View style={{ flex: 1 }}>
                <AppText weight="bold" style={styles.mainTitle}>
                  {data.meterName}
                </AppText>
                <AppText style={styles.subText}>
                  Serial:{" "}
                  <AppText weight="bold" style={{ color: COLORS.TEXT_PRIMARY }}>
                    {data.serialNo || "N/A"}
                  </AppText>
                </AppText>
              </View>
            </View>

            <View style={styles.divider} />

            <View style={styles.detailRow}>
              <View>
                <AppText style={styles.detailLabel}>Origin Location</AppText>
                <View
                  style={{
                    flexDirection: "row",
                    alignItems: "center",
                    marginTop: rs(4),
                    gap: rs(4)
                  }}
                >
                  <Feather
                    name="map-pin"
                    size={rf(12)}
                    color={COLORS.TEXT_MUTED}
                  />
                  <AppText style={styles.detailValue}>
                    {data.location || "Main Store"}
                  </AppText>
                </View>
              </View>
              <View>
                <AppText style={styles.detailLabel}>Verified By</AppText>
                <View
                  style={{
                    flexDirection: "row",
                    alignItems: "center",
                    marginTop: rs(4),
                    gap: rs(4)
                  }}
                >
                  <Feather name="shield" size={rf(12)} color={COLORS.SUCCESS} />
                  <AppText style={styles.detailValue}>Store Manager</AppText>
                </View>
              </View>
            </View>
          </View>

          {/* --- ASSIGNED USER CARD --- */}
          <View style={styles.sectionCard}>
            <View style={styles.cardHeaderRow}>
              <AppText style={styles.sectionLabel}>ALLOCATED TO</AppText>
            </View>

            <View style={styles.userRow}>
              <View style={styles.avatar}>
                <Feather name="user" size={rf(20)} color={COLORS.TEXT_LIGHT} />
              </View>
              <View style={{ flex: 1 }}>
                <AppText weight="bold" style={styles.userName}>
                  {data.assignedTo}
                </AppText>
                <AppText style={styles.userRole}>{data.userRole}</AppText>
              </View>

              {/* Quick Actions */}
              <View style={styles.actionRow}>
                <TouchableOpacity
                  onPress={handleCall}
                  style={styles.actionIcon}
                >
                  <Feather name="phone" size={rf(16)} color={COLORS.PRIMARY} />
                </TouchableOpacity>
                <TouchableOpacity style={styles.actionIcon}>
                  <Feather
                    name="message-square"
                    size={rf(16)}
                    color={COLORS.PRIMARY}
                  />
                </TouchableOpacity>
              </View>
            </View>
          </View>

          {/* --- TIMELINE HISTORY --- */}
          <View style={styles.sectionCard}>
            <AppText style={styles.sectionLabel}>TRACKING HISTORY</AppText>
            <View style={{ marginTop: rs(15) }}>
              {renderTimelineStep("GRN Created", "10 Dec, 09:00 AM", true)}
              {renderTimelineStep(
                "Verified by Store",
                "11 Dec, 02:30 PM",
                true
              )}
              {renderTimelineStep("Allocated to User", data.assignedDate, true)}
              {renderTimelineStep(
                "User Acknowledgement",
                isPending ? "Pending..." : "14 Dec, 05:00 PM",
                !isPending,
                true
              )}
            </View>
          </View>
        </ScrollView>
      </View>
    </PageWrapper>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.BACKGROUND
  },
  scrollContent: {
    padding: rs(20),
    paddingBottom: rs(100)
  },

  // --- HEADER ---
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: rs(20),
    paddingVertical: rs(15),
    backgroundColor: COLORS.SURFACE,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.BORDER
  },
  backBtn: {
    padding: rs(8),
    marginLeft: -rs(8)
  },
  headerTitle: {
    fontSize: rf(18),
    color: COLORS.TEXT_PRIMARY
  },

  // --- TOP SECTION ---
  topSection: {
    marginBottom: rs(20),
    alignItems: "center"
  },
  grnBadge: {
    backgroundColor: COLORS.BACKGROUND,
    paddingHorizontal: rs(12),
    paddingVertical: rs(4),
    borderRadius: rs(20),
    marginBottom: rs(12),
    borderWidth: 1,
    borderColor: COLORS.BORDER
  },
  grnText: {
    fontSize: rf(12),
    fontWeight: "600",
    color: COLORS.TEXT_SECONDARY
  },
  statusBanner: {
    width: "100%",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    padding: rs(12),
    borderRadius: rs(12),
    gap: rs(8),
    borderWidth: 1
  },
  statusBannerText: {
    fontSize: rf(13)
  },

  // --- CARDS ---
  sectionCard: {
    backgroundColor: COLORS.SURFACE,
    borderRadius: rs(16),
    padding: rs(20),
    marginBottom: rs(16),
    shadowColor: COLORS.SHADOW,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 3,
    borderWidth: 1,
    borderColor: "rgba(0,0,0,0.02)"
  },
  cardHeaderRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: rs(16)
  },
  sectionLabel: {
    fontSize: rf(11),
    color: COLORS.TEXT_MUTED,
    fontWeight: "bold",
    letterSpacing: 1
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: rs(16)
  },
  iconBox: {
    width: rs(50),
    height: rs(50),
    borderRadius: rs(12),
    backgroundColor: COLORS.PRIMARY_LIGHT,
    justifyContent: "center",
    alignItems: "center"
  },
  mainTitle: {
    fontSize: rf(16),
    color: COLORS.TEXT_PRIMARY
  },
  subText: {
    fontSize: rf(13),
    color: COLORS.TEXT_SECONDARY,
    marginTop: rs(2)
  },
  divider: {
    height: 1,
    backgroundColor: COLORS.BORDER_LIGHT,
    marginVertical: rs(16)
  },
  detailRow: {
    flexDirection: "row",
    justifyContent: "space-between"
  },
  detailLabel: {
    fontSize: rf(12),
    color: COLORS.TEXT_MUTED
  },
  detailValue: {
    fontSize: rf(13),
    color: COLORS.TEXT_PRIMARY,
    fontWeight: "500"
  },

  // --- USER SECTION ---
  userRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: rs(12)
  },
  avatar: {
    width: rs(44),
    height: rs(44),
    borderRadius: rs(22),
    backgroundColor: COLORS.PLACEHOLDER,
    justifyContent: "center",
    alignItems: "center"
  },
  userName: {
    fontSize: rf(15),
    color: COLORS.TEXT_PRIMARY
  },
  userRole: {
    fontSize: rf(13),
    color: COLORS.TEXT_SECONDARY
  },
  actionRow: {
    flexDirection: "row",
    gap: rs(10)
  },
  actionIcon: {
    padding: rs(10),
    backgroundColor: COLORS.PRIMARY_LIGHT,
    borderRadius: rs(10)
  },

  // --- TIMELINE ---
  stepRow: {
    flexDirection: "row",
    minHeight: rs(56) // Ensure line has length
  },
  stepLeft: {
    alignItems: "center",
    marginRight: rs(16),
    width: rs(20)
  },
  dot: {
    width: rs(12),
    height: rs(12),
    borderRadius: rs(6),
    borderWidth: 2,
    zIndex: 1
  },
  line: {
    width: 2,
    flex: 1,
    backgroundColor: COLORS.BORDER,
    marginVertical: rs(-2)
  },
  stepRight: {
    marginTop: -rs(4),
    paddingBottom: rs(12)
  },
  stepTitle: {
    fontSize: rf(13)
  },
  stepDate: {
    fontSize: rf(11),
    color: COLORS.TEXT_MUTED,
    marginTop: rs(2)
  },

  // --- FOOTER ---
  footer: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: COLORS.SURFACE,
    padding: rs(20),
    paddingBottom: Platform.OS === "ios" ? rs(30) : rs(20),
    flexDirection: "row",
    gap: rs(12),
    borderTopWidth: 1,
    borderTopColor: COLORS.BORDER,
    shadowColor: COLORS.SHADOW,
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 10
  },
  footerBtnSecondary: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: rs(14),
    borderRadius: rs(12),
    backgroundColor: COLORS.BACKGROUND,
    borderWidth: 1,
    borderColor: COLORS.BORDER,
    gap: rs(8)
  },
  footerBtnPrimary: {
    flex: 2,
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: rs(14),
    borderRadius: rs(12),
    backgroundColor: COLORS.PRIMARY,
    shadowColor: COLORS.PRIMARY,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 3
  },
  btnTextSecondary: {
    color: COLORS.TEXT_PRIMARY,
    fontSize: rf(14),
    fontWeight: "600"
  },
  btnTextPrimary: {
    color: COLORS.TEXT_LIGHT,
    fontSize: rf(14)
  }
});
