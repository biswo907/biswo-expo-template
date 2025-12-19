import React, { createContext, useContext, useState } from "react";
import {
  ActivityIndicator,
  Modal,
  Text,
  TouchableOpacity,
  View
} from "react-native";

interface ConfirmOptions {
  title?: string;
  message?: string;
  confirmText?: string;
  cancelText?: string;

  // Parent returns true => close modal
  // Parent returns false => keep modal open
  onConfirm?: () => Promise<boolean> | boolean;
}

interface ConfirmModalContextType {
  openModal: (options: ConfirmOptions) => void; // renamed
  closeModal: () => void;
}

const ConfirmModalContext = createContext<ConfirmModalContextType>({
  openModal: () => {}, // renamed
  closeModal: () => {}
});

// export const useConfirm = () => useContext(ConfirmModalContext);
export const useActionModal = () => useContext(ConfirmModalContext);

export const ConfirmModalProvider = ({ children }: any) => {
  const [visible, setVisible] = useState(false);
  const [loading, setLoading] = useState(false);
  const [options, setOptions] = useState<ConfirmOptions>({});

  const openModal = (opts: ConfirmOptions) => {
    // renamed
    setOptions(opts);
    setVisible(true);
    setLoading(false);
  };

  const closeModal = () => {
    setVisible(false);
    setLoading(false);
  };

  const handleConfirmPress = async () => {
    if (!options.onConfirm) {
      closeModal();
      return;
    }

    try {
      setLoading(true);

      const result = await options.onConfirm();

      if (result) {
        closeModal();
      } else {
        setLoading(false);
      }
    } catch (err) {
      console.log("Confirm action error:", err);
      setLoading(false);
    }
  };

  return (
    <ConfirmModalContext.Provider value={{ openModal, closeModal }}>
      {children}

      {/* modal unchanged */}
      <Modal
        visible={visible}
        transparent
        animationType="fade"
        onRequestClose={loading ? undefined : closeModal}
      >
        <View
          style={{
            flex: 1,
            backgroundColor: "rgba(0,0,0,0.5)",
            justifyContent: "center",
            alignItems: "center"
          }}
        >
          <View
            style={{
              width: "85%",
              backgroundColor: "#fff",
              padding: 20,
              borderRadius: 12
            }}
          >
            <Text style={{ fontSize: 18, fontWeight: "600", marginBottom: 10 }}>
              {options.title || "Are you sure?"}
            </Text>

            <Text style={{ fontSize: 16, color: "#555", marginBottom: 20 }}>
              {options.message || "Please confirm this action."}
            </Text>

            <View
              style={{
                flexDirection: "row",
                justifyContent: "flex-end",
                alignItems: "center",
                gap: 20
              }}
            >
              <TouchableOpacity onPress={closeModal} disabled={loading}>
                <Text
                  style={{
                    fontSize: 16,
                    color: loading ? "#ccc" : "gray"
                  }}
                >
                  {options.cancelText || "Cancel"}
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                onPress={handleConfirmPress}
                disabled={loading}
                style={{ flexDirection: "row", alignItems: "center" }}
              >
                {loading && (
                  <ActivityIndicator
                    size="small"
                    style={{ marginRight: 6 }}
                    color="red"
                  />
                )}

                <Text
                  style={{
                    fontSize: 16,
                    fontWeight: "600",
                    color: loading ? "#fab1b1" : "red"
                  }}
                >
                  {loading ? "Processing..." : options.confirmText || "Confirm"}
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </ConfirmModalContext.Provider>
  );
};

// uses

// openModal({
//     title: "Delete Vendor?",
//     message: "Are you sure you want to delete this vendor?",
//     confirmText: "Delete",
//     cancelText: "Cancel",

//     onConfirm: async () => {
//       const res = await deleteVendorAPI();

//       if (res?.status === 200) {
//         showSnackbar("Vendor deleted", "success");
//         return true;      // <-- CLOSE MODAL
//       } else {
//         showSnackbar("Delete failed", "error");
//         return false;     // <-- KEEP MODAL OPEN
//       }
//     }
//   });
