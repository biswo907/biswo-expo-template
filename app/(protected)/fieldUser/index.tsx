import { Feather } from "@expo/vector-icons";
import { router } from "expo-router";
import React, { useState } from "react";
import {
  FlatList,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  View
} from "react-native";

// --- Utils & Components ---
import { AppText } from "@/src/shared/AppText";
import PageWrapper from "@/src/shared/PageWrapper";
import { rf, rs } from "@/src/utils/responsive";

// --- Global Constants ---
import COLORS from "@/src/constants/colors";

// --- Mock Data ---
const USERS_DATA = [
  {
    id: "1",
    name: "Ramesh Kumar",
    role: "Senior Installer",
    allocated: 20,
    approved: 18,
    phone: "9876543210"
  },
  {
    id: "2",
    name: "Suresh Malik",
    role: "Field Technician",
    allocated: 15,
    approved: 5, // Low performance
    phone: "9876543211"
  },
  {
    id: "3",
    name: "Rahul Singh",
    role: "Logistics",
    allocated: 12,
    approved: 12, // 100%
    phone: "9876543212"
  },
  {
    id: "4",
    name: "Deepak Mishra",
    role: "Network Eng.",
    allocated: 25,
    approved: 15,
    phone: "9876543213"
  },
  {
    id: "5",
    name: "Anita Das",
    role: "Site Inspector",
    allocated: 8,
    approved: 2,
    phone: "9876543214"
  },
  {
    id: "6",
    name: "Vikram R",
    role: "Installer",
    allocated: 30,
    approved: 28,
    phone: "9876543215"
  }
];

export default function FieldUsersScreen() {
  const [searchQuery, setSearchQuery] = useState("");
  const [filteredData, setFilteredData] = useState(USERS_DATA);

  // --- Logic ---
  const handleSearch = (text: string) => {
    setSearchQuery(text);
    if (text) {
      const filtered = USERS_DATA.filter(
        (item) =>
          item.name.toLowerCase().includes(text.toLowerCase()) ||
          item.role.toLowerCase().includes(text.toLowerCase())
      );
      setFilteredData(filtered);
    } else {
      setFilteredData(USERS_DATA);
    }
  };

  const getProgressColor = (percent: number) => {
    if (percent >= 0.75) return COLORS.SUCCESS;
    if (percent >= 0.4) return COLORS.WARNING;
    return COLORS.ERROR;
  };

  const handleNavigateDetails = (item: any) => {
    router.push({
      pathname: "/(protected)/fieldUser/fieldUserDetailsScreen",
      params: {
        item: JSON.stringify(item)
      }
    });
  };

  const renderUserCard = ({ item }: { item: any }) => {
    const progress = item.approved / item.allocated;
    const progressPercent = Math.round(progress * 100);
    const barColor = getProgressColor(progress);
    const pending = item.allocated - item.approved;

    return (
      <TouchableOpacity
        style={styles.card}
        activeOpacity={0.8}
        onPress={() => handleNavigateDetails(item)}
      >
        {/* Header Row: Avatar & Name */}
        <View style={styles.cardHeader}>
          <View style={styles.userInfo}>
            <View style={[styles.avatar, { backgroundColor: barColor }]}>
              <AppText weight="bold" style={styles.avatarText}>
                {item.name.charAt(0)}
              </AppText>
            </View>
            <View>
              <AppText weight="bold" style={styles.userName}>
                {item.name}
              </AppText>
              <AppText style={styles.userRole}>{item.role}</AppText>
            </View>
          </View>

          {/* Action Buttons */}
          <View style={styles.actions}>
            <TouchableOpacity style={styles.iconBtn}>
              <Feather
                name="phone"
                size={rf(16)}
                color={COLORS.TEXT_SECONDARY}
              />
            </TouchableOpacity>
            <TouchableOpacity style={styles.iconBtn}>
              <Feather
                name="message-square"
                size={rf(16)}
                color={COLORS.TEXT_SECONDARY}
              />
            </TouchableOpacity>
          </View>
        </View>

        {/* Stats Row */}
        <View style={styles.statsContainer}>
          <View style={styles.statItem}>
            <AppText weight="bold" style={styles.statValue}>
              {item.allocated}
            </AppText>
            <AppText style={styles.statLabel}>Allocated</AppText>
          </View>
          <View style={styles.verticalLine} />
          <View style={styles.statItem}>
            <AppText
              weight="bold"
              style={[styles.statValue, { color: COLORS.PRIMARY }]}
            >
              {item.approved}
            </AppText>
            <AppText style={styles.statLabel}>Approved</AppText>
          </View>
          <View style={styles.verticalLine} />
          <View style={styles.statItem}>
            {/* If 0 pending, show Check icon */}
            {pending === 0 ? (
              <Feather
                name="check-circle"
                size={rf(18)}
                color={COLORS.SUCCESS}
                style={{ marginBottom: rs(2) }}
              />
            ) : (
              <AppText
                weight="bold"
                style={[styles.statValue, { color: COLORS.TEXT_MUTED }]}
              >
                {pending}
              </AppText>
            )}
            <AppText style={styles.statLabel}>Pending</AppText>
          </View>
        </View>

        {/* Progress Bar */}
        <View style={styles.progressSection}>
          <View style={styles.progressRow}>
            <AppText style={styles.progressLabel}>Completion Rate</AppText>
            <AppText
              weight="bold"
              style={[styles.progressPercent, { color: barColor }]}
            >
              {progressPercent}%
            </AppText>
          </View>
          <View style={styles.progressBarBg}>
            <View
              style={[
                styles.progressBarFill,
                { width: `${progressPercent}%`, backgroundColor: barColor }
              ]}
            />
          </View>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <PageWrapper>
      <View style={styles.container}>
        {/* --- Header --- */}
        <View style={styles.header}>
          <View>
            <AppText weight="bold" style={styles.headerTitle}>
              Field Team
            </AppText>
            <AppText style={styles.headerSub}>
              Manage users & allocations
            </AppText>
          </View>
          <View style={styles.totalBadge}>
            <AppText weight="bold" style={styles.totalBadgeText}>
              {USERS_DATA.length}
            </AppText>
            <AppText style={styles.totalBadgeLabel}>Active</AppText>
          </View>
        </View>

        {/* --- Search --- */}
        <View style={styles.searchContainer}>
          <View style={styles.searchBox}>
            <Feather name="search" size={rf(18)} color={COLORS.TEXT_MUTED} />
            <TextInput
              style={styles.input}
              placeholder="Search by name or role..."
              placeholderTextColor={COLORS.TEXT_MUTED}
              value={searchQuery}
              onChangeText={handleSearch}
            />
          </View>
        </View>

        {/* --- List --- */}
        <FlatList
          data={filteredData}
          keyExtractor={(item) => item.id}
          renderItem={renderUserCard}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
          ListEmptyComponent={
            <View style={styles.emptyState}>
              <Feather name="users" size={rf(40)} color={COLORS.BORDER} />
              <AppText style={styles.emptyText}>No users found</AppText>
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
  // Header
  header: {
    paddingHorizontal: rs(20),
    paddingVertical: rs(16),
    backgroundColor: COLORS.SURFACE,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    borderBottomWidth: 1,
    borderBottomColor: COLORS.BORDER
  },
  headerTitle: {
    fontSize: rf(20),
    color: COLORS.TEXT_PRIMARY
  },
  headerSub: {
    fontSize: rf(12),
    color: COLORS.TEXT_SECONDARY
  },
  totalBadge: {
    alignItems: "center",
    backgroundColor: COLORS.BACKGROUND,
    paddingHorizontal: rs(12),
    paddingVertical: rs(6),
    borderRadius: rs(8)
  },
  totalBadgeText: {
    fontSize: rf(14),
    color: COLORS.TEXT_PRIMARY
  },
  totalBadgeLabel: {
    fontSize: rf(10),
    color: COLORS.TEXT_SECONDARY
  },

  // Search
  searchContainer: {
    padding: rs(20),
    paddingBottom: rs(10)
  },
  searchBox: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: COLORS.SURFACE,
    borderRadius: rs(12),
    paddingHorizontal: rs(12),
    height: rs(46),
    borderWidth: 1,
    borderColor: COLORS.BORDER,
    gap: rs(10)
  },
  input: {
    flex: 1,
    fontSize: rf(14),
    color: COLORS.TEXT_PRIMARY,
    height: "100%"
  },

  // List
  listContent: {
    paddingHorizontal: rs(20),
    paddingBottom: rs(40)
  },
  card: {
    backgroundColor: COLORS.SURFACE,
    borderRadius: rs(16),
    padding: rs(16),
    marginBottom: rs(16),
    // Soft Shadow
    shadowColor: COLORS.SHADOW,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 3,
    borderWidth: 1,
    borderColor: COLORS.BORDER_LIGHT
  },

  // Card Header
  cardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: rs(16)
  },
  userInfo: {
    flexDirection: "row",
    alignItems: "center",
    gap: rs(12)
  },
  avatar: {
    width: rs(42),
    height: rs(42),
    borderRadius: rs(21),
    justifyContent: "center",
    alignItems: "center",
    opacity: 0.9
  },
  avatarText: {
    color: COLORS.TEXT_LIGHT,
    fontSize: rf(18)
  },
  userName: {
    fontSize: rf(15),
    color: COLORS.TEXT_PRIMARY
  },
  userRole: {
    fontSize: rf(12),
    color: COLORS.TEXT_SECONDARY
  },
  actions: {
    flexDirection: "row",
    gap: rs(8)
  },
  iconBtn: {
    width: rs(32),
    height: rs(32),
    borderRadius: rs(16),
    backgroundColor: COLORS.BACKGROUND,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderColor: COLORS.BORDER
  },

  // Stats Grid
  statsContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: COLORS.BACKGROUND,
    borderRadius: rs(12),
    paddingVertical: rs(12),
    paddingHorizontal: rs(20),
    marginBottom: rs(16)
  },
  statItem: {
    alignItems: "center",
    flex: 1
  },
  verticalLine: {
    width: 1,
    height: rs(20),
    backgroundColor: COLORS.BORDER
  },
  statValue: {
    fontSize: rf(16),
    color: COLORS.TEXT_PRIMARY,
    marginBottom: rs(2)
  },
  statLabel: {
    fontSize: rf(10),
    color: COLORS.TEXT_MUTED,
    textTransform: "uppercase",
    letterSpacing: 0.5
  },

  // Progress Bar
  progressSection: {
    gap: rs(6)
  },
  progressRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center"
  },
  progressLabel: {
    fontSize: rf(11),
    color: COLORS.TEXT_MUTED
  },
  progressPercent: {
    fontSize: rf(12)
  },
  progressBarBg: {
    height: rs(6),
    backgroundColor: COLORS.BORDER_LIGHT,
    borderRadius: rs(3),
    width: "100%",
    overflow: "hidden"
  },
  progressBarFill: {
    height: "100%",
    borderRadius: rs(3)
  },

  // Empty State
  emptyState: {
    alignItems: "center",
    marginTop: rs(60),
    opacity: 0.6
  },
  emptyText: {
    marginTop: rs(10),
    color: COLORS.TEXT_MUTED,
    fontSize: rf(14)
  }
});
