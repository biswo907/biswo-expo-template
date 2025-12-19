import React, { useEffect, useState } from "react";
import {
  ScrollView,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  View
} from "react-native";
import AppIcon from "../constants/appIcons";
import COLORS from "../constants/colors";
import { rf, rs } from "../utils/responsive";
import { AppText } from "./AppText";

interface DropdownItem {
  id: string;
  name: string;
  disabled?: boolean;
}

interface AppDropdownProps {
  label?: string;
  data: DropdownItem[];
  single?: boolean;
  selectedItems: DropdownItem[];
  onSelect: (items: DropdownItem[]) => void;
  placeholder?: string;
  error?: string;
  disabled?: boolean;
}

const AppDropdown: React.FC<AppDropdownProps> = ({
  label,
  data,
  single = false,
  selectedItems: initial,
  onSelect,
  placeholder = "Select",
  error,
  disabled
}) => {
  const [visible, setVisible] = useState(false);
  const [search, setSearch] = useState("");
  const [selectedItems, setSelectedItems] = useState<DropdownItem[]>(initial);

  useEffect(() => {
    setSelectedItems(initial);
  }, [initial]);

  const handleSelect = (item: DropdownItem) => {
    if (single) {
      setSelectedItems([item]);
      onSelect([item]);
      setVisible(false);
    } else {
      const exists = selectedItems?.some((i) => i.id === item.id);

      const updated = exists
        ? selectedItems?.filter((i) => i?.id !== item?.id)
        : [...selectedItems, item];

      setSelectedItems(updated);
    }
  };

  const handleDone = () => {
    onSelect(selectedItems);
    setVisible(false);
  };

  const filteredData = data?.filter(
    (item) =>
      item?.name &&
      typeof item.name === "string" &&
      item.name.toLowerCase().includes((search || "").toLowerCase())
  );

  return (
    <View style={{ marginBottom: rs(5) }}>
      {label && <AppText style={styles.label}>{label}</AppText>}

      {/* INPUT BOX */}
      <TouchableOpacity
        disabled={disabled}
        onPress={() => setVisible(!visible)}
        style={[styles.box, { borderColor: error ? "#D9534F" : "#E2E2E2" }]}
      >
        <AppText style={styles.boxText}>
          {selectedItems?.length === 0
            ? placeholder
            : single
            ? selectedItems[0].name
            : `Selected (${selectedItems?.length})`}
        </AppText>

        {/* UPDATED: Uses AppIcon.ArrowUpIcon / ArrowDownIcon */}
        {visible ? (
          <AppIcon.ArrowUpIcon size={16} color="#777" />
        ) : (
          <AppIcon.ArrowDownIcon size={16} color="#777" />
        )}
      </TouchableOpacity>

      {/* SELECTED BADGES */}
      {!visible && !single && selectedItems?.length > 0 && (
        <ScrollView
          style={{ marginTop: rs(8), maxHeight: rs(45) }}
          horizontal
          showsHorizontalScrollIndicator={false}
        >
          {selectedItems?.map((item) => (
            <View key={item.id} style={styles.badge}>
              <AppText style={styles.badgeText}>{item.name}</AppText>
              <TouchableOpacity
                onPress={() =>
                  setSelectedItems(
                    selectedItems?.filter((i) => i?.id !== item?.id)
                  )
                }
              >
                {/* UPDATED: Uses AppIcon.CloseIcon */}
                <AppIcon.CloseIcon size={12} color="#FFF" />
              </TouchableOpacity>
            </View>
          ))}
        </ScrollView>
      )}

      {/* DROPDOWN LIST */}
      {visible && (
        <View style={styles.dropdown}>
          <View style={styles.searchRow}>
            {/* UPDATED: Uses AppIcon.SearchIcon */}
            <AppIcon.SearchIcon size={20} color="#888" />
            <TextInput
              placeholder="Search..."
              value={search}
              onChangeText={setSearch}
              style={styles.searchInput}
            />
          </View>

          <ScrollView
            showsVerticalScrollIndicator={false}
            nestedScrollEnabled={true}
            keyboardShouldPersistTaps="handled"
            style={{ maxHeight: rs(250) }}
          >
            {filteredData?.map((item) => {
              const isSelected = selectedItems.some((i) => i.id === item.id);

              return (
                <TouchableOpacity
                  key={item.id}
                  disabled={item.disabled}
                  onPress={() => handleSelect(item)}
                  style={[styles.item, isSelected && styles.itemSelected]}
                >
                  <AppText style={styles.itemText}>{item.name}</AppText>

                  {/* UPDATED: Uses AppIcon.CheckIcon */}
                  {isSelected && <AppIcon.CheckIcon />}
                </TouchableOpacity>
              );
            })}
          </ScrollView>

          {filteredData?.length === 0 && (
            <View style={styles.noItem}>
              {/* UPDATED: Uses AppIcon.NoItemIcon */}
              <AppIcon.NoItemIcon size={20} color="#888" />
              <AppText style={styles.noItemText}>No items found</AppText>
            </View>
          )}

          {!single && (
            <TouchableOpacity
              activeOpacity={0.7}
              onPress={handleDone}
              style={styles.doneBtn}
            >
              <AppText weight="medium" style={styles.doneText}>
                Done
              </AppText>
            </TouchableOpacity>
          )}
        </View>
      )}

      {error && <AppText style={styles.error}>{error}</AppText>}
    </View>
  );
};

const styles = StyleSheet.create({
  label: {
    fontSize: rf(13),
    marginBottom: rs(3),
    color: "#1A1A1A"
  },
  box: {
    height: rs(50),
    borderWidth: 1,
    borderRadius: rs(14),
    paddingHorizontal: rs(14),
    backgroundColor: "#FFF",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between"
  },
  boxText: {
    color: "#000",
    fontSize: rf(14),
    flex: 1
  },
  dropdown: {
    marginTop: rs(10),
    // padding: rs(12),
    paddingHorizontal: rs(12),
    paddingTop: rs(12),
    paddingBottom: rs(2),
    backgroundColor: "#F8FAFC",
    borderRadius: rs(12),
    borderWidth: 1,
    borderColor: "#DDD"
  },
  searchRow: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#EEE",
    paddingVertical: rs(2),
    paddingHorizontal: rs(8),
    borderRadius: rs(8),
    marginBottom: rs(12)
  },
  searchInput: {
    flex: 1,
    marginLeft: rs(8),
    fontSize: rf(14)
  },
  item: {
    paddingVertical: rs(12),
    paddingHorizontal: rs(8),
    borderBottomWidth: 1,
    borderBottomColor: "#EEE",
    flexDirection: "row",
    justifyContent: "space-between"
  },
  itemText: {
    fontSize: rf(14),
    color: "#333"
  },
  itemSelected: {
    backgroundColor: "#dfe6e9"
  },
  badge: {
    flexDirection: "row",
    backgroundColor: "#222f3e",
    paddingVertical: rs(6),
    paddingHorizontal: rs(10),
    borderRadius: rs(20),
    marginRight: rs(8),
    alignItems: "center"
  },
  badgeText: {
    color: "#FFF",
    marginRight: rs(6),
    fontSize: rf(12)
  },
  noItem: {
    flexDirection: "row",
    paddingVertical: rs(10),
    justifyContent: "center",
    alignItems: "center"
  },
  noItemText: {
    marginLeft: rs(6),
    fontSize: rf(14),
    color: "#777"
  },
  doneBtn: {
    // backgroundColor: "#222f3e",
    backgroundColor: COLORS.PRIMARY,
    paddingVertical: rs(12),
    borderRadius: rs(8),
    marginTop: rs(12),
    alignItems: "center"
  },
  doneText: {
    color: COLORS.TEXT_DARK,
    fontSize: rf(14),
    fontWeight: "600"
  },
  error: {
    color: "#D9534F",
    marginTop: rs(4),
    fontSize: rf(11)
  }
});

export default AppDropdown;
// Uses

//   const [service, setService] = useState([]);

//   const serviceList = [{ id: 1, name: "yguy" }];
// <AppDropdown
//   label="Category"
//   data={serviceList}
//   selectedItems={service}
//   onSelect={setService}
//   error={!service.length ? "Please select category" : ""}
// />;
