import { hp, rf, wp } from "@/src/utils/responsive";
import React from "react";
import {
  Dimensions,
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  View
} from "react-native";
import AppIcon from "../../constants/appIcons";
import { AppText } from "../../shared/AppText";

const { height } = Dimensions.get("window");

interface AppModalProps {
  visible: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
}

const AppModal: React.FC<AppModalProps> = ({
  visible,
  onClose,
  title,
  children
}) => {
  return (
    <Modal
      animationType="fade"
      transparent
      visible={visible}
      onRequestClose={onClose}
    >
      <View style={styles.overlay}>
        {/* Backdrop */}
        <Pressable style={styles.backdrop} onPress={onClose} />

        {/* Modal Body */}
        <View style={styles.modalContainer}>
          {/* Header */}
          <View style={styles.header}>
            <AppText style={styles.title}>{title}</AppText>

            <TouchableOpacity onPress={onClose} style={styles.closeButton}>
              <AppIcon.CloseIcon color="black" size={rf(16)} />
            </TouchableOpacity>
          </View>

          {/* Scrollable Content */}
          <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.scrollContent}
            bounces={false}
          >
            {children}
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: wp(6),
    backgroundColor: "rgba(0, 0, 0, 0.5)"
  },
  backdrop: {
    ...StyleSheet.absoluteFillObject,
    zIndex: -1
  },
  modalContainer: {
    width: "100%",
    maxHeight: height * 0.75, // Responsive height
    backgroundColor: "#FFFFFF",
    borderRadius: rf(18),
    paddingHorizontal: wp(6),
    paddingTop: hp(1.5),

    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: hp(1.2)
    },
    shadowOpacity: 0.25,
    shadowRadius: rf(8),
    elevation: 10
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: hp(1.5),
    borderBottomWidth: 1,
    borderBottomColor: "#F0F0F0",
    paddingBottom: hp(1.2)
  },
  title: {
    fontSize: rf(18),
    fontWeight: "700",
    color: "#1A1A1A"
  },
  closeButton: {
    padding: wp(1.5),
    backgroundColor: "#F7F8F9",
    borderRadius: rf(20)
  },
  scrollContent: {
    paddingBottom: hp(2)
  }
});

export default AppModal;
