import { Ionicons } from "@expo/vector-icons";
import {
  BarcodeScanningResult,
  CameraView,
  useCameraPermissions
} from "expo-camera";
import React, { useState } from "react";
import {
  Alert,
  Modal,
  Platform,
  StatusBar,
  StyleSheet,
  Text,
  ToastAndroid,
  TouchableOpacity,
  View,
  ViewStyle
} from "react-native";
import { JSX } from "react/jsx-runtime";

/* -------------------------------------------------------------------------- */
/*                                    TYPES                                   */
/* -------------------------------------------------------------------------- */

interface ScanResult {
  type: string;
  data: string;
}

interface BarcodeScannerProps {
  onScanSuccess?: (result: ScanResult) => void;
  onScanError?: (error: Error) => void;
  iconSize?: number;
  iconColor?: string;
  style?: ViewStyle;
}

/* -------------------------------------------------------------------------- */
/*                               MAIN COMPONENT                               */
/* -------------------------------------------------------------------------- */

const BarcodeScanner: React.FC<BarcodeScannerProps> = ({
  onScanSuccess,
  onScanError,
  iconSize = 24,
  iconColor = "#000",
  style = {}
}) => {
  const [isModalVisible, setIsModalVisible] = useState<boolean>(false);
  const [permission, requestPermission] = useCameraPermissions();
  const [scanned, setScanned] = useState<boolean>(false);

  /* -------------------------------------------------------------------------- */
  /*                                   HELPERS                                  */
  /* -------------------------------------------------------------------------- */

  const showToast = (message: string): void => {
    if (Platform.OS === "android") {
      ToastAndroid.show(message, ToastAndroid.SHORT);
    } else {
      Alert.alert("Scanner", message);
    }
  };

  const handleBarCodeScanned = (result: BarcodeScanningResult): void => {
    if (scanned) return;

    const { type, data } = result;

    setScanned(true);
    console.log("Barcode scanned:", { type, data });

    setIsModalVisible(false);

    onScanSuccess?.({ type, data });

    showToast(`Scanned: ${data}`);

    setTimeout(() => {
      setScanned(false);
    }, 2000);
  };

  const openScanner = async (): Promise<void> => {
    try {
      if (!permission) {
        const error = new Error("Camera permission not available");
        showToast(error.message);
        onScanError?.(error);
        return;
      }

      if (!permission.granted) {
        const { granted } = await requestPermission();
        if (!granted) {
          const error = new Error("Camera permission denied");
          showToast(error.message);
          onScanError?.(error);
          return;
        }
      }

      setScanned(false);
      setIsModalVisible(true);
    } catch (error) {
      const err = error as Error;
      console.error("Error opening scanner:", err);
      showToast("Failed to open scanner");
      onScanError?.(err);
    }
  };

  const closeScanner = (): void => {
    setIsModalVisible(false);
    setScanned(false);
  };

  const renderScannerOverlay = (): JSX.Element => (
    <View style={styles.overlay}>
      <View style={styles.topOverlay} />
      <View style={styles.middleRow}>
        <View style={styles.sideOverlay} />
        <View style={styles.scanArea}>
          <View style={styles.scanFrame}>
            <View style={[styles.corner, styles.topLeft]} />
            <View style={[styles.corner, styles.topRight]} />
            <View style={[styles.corner, styles.bottomLeft]} />
            <View style={[styles.corner, styles.bottomRight]} />
          </View>
        </View>
        <View style={styles.sideOverlay} />
      </View>
      <View style={styles.bottomOverlay}>
        <Text style={styles.instructionText}>
          Position the barcode or QR code within the frame
        </Text>
        <TouchableOpacity style={styles.cancelButton} onPress={closeScanner}>
          <Text style={styles.cancelButtonText}>Cancel</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  /* -------------------------------------------------------------------------- */
  /*                                   RENDER                                   */
  /* -------------------------------------------------------------------------- */

  return (
    <>
      <TouchableOpacity
        style={[styles.iconButton, style]}
        onPress={openScanner}
        activeOpacity={0.7}
      >
        <Ionicons name="qr-code-outline" size={iconSize} color={iconColor} />
      </TouchableOpacity>

      <Modal
        visible={isModalVisible}
        animationType="slide"
        onRequestClose={closeScanner}
      >
        <StatusBar barStyle="light-content" backgroundColor="#000" />
        <View style={styles.modalContainer}>
          {permission?.granted ? (
            <>
              <CameraView
                style={styles.camera}
                facing="back"
                onBarcodeScanned={scanned ? undefined : handleBarCodeScanned}
                barcodeScannerSettings={{
                  barcodeTypes: [
                    "qr",
                    "pdf417",
                    "aztec",
                    "ean13",
                    "ean8",
                    "upc_e",
                    "datamatrix",
                    "code128",
                    "code39",
                    "code93",
                    "codabar",
                    "itf14",
                    "upc_a"
                  ]
                }}
              />
              {renderScannerOverlay()}
            </>
          ) : (
            <View style={styles.permissionContainer}>
              <Ionicons name="camera-outline" size={64} color="#666" />
              <Text style={styles.permissionText}>
                Camera permission is required to scan barcodes
              </Text>
              <TouchableOpacity
                style={styles.permissionButton}
                onPress={requestPermission}
              >
                <Text style={styles.permissionButtonText}>
                  Grant Permission
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.cancelButton}
                onPress={closeScanner}
              >
                <Text style={styles.cancelButtonText}>Cancel</Text>
              </TouchableOpacity>
            </View>
          )}
        </View>
      </Modal>
    </>
  );
};

/* -------------------------------------------------------------------------- */
/*                                   STYLES                                   */
/* -------------------------------------------------------------------------- */

const styles = StyleSheet.create({
  iconButton: {
    padding: 8,
    borderRadius: 8,
    backgroundColor: "transparent",
    alignItems: "center",
    justifyContent: "center"
  },
  modalContainer: {
    flex: 1,
    backgroundColor: "#000"
  },
  camera: {
    flex: 1
  },
  overlay: {
    ...StyleSheet.absoluteFillObject
  },
  topOverlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.6)"
  },
  middleRow: {
    flexDirection: "row",
    height: 250
  },
  sideOverlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.6)"
  },
  scanArea: {
    width: 250,
    height: 250,
    justifyContent: "center",
    alignItems: "center"
  },
  scanFrame: {
    width: 220,
    height: 220
  },
  corner: {
    position: "absolute",
    width: 20,
    height: 20,
    borderColor: "#00FF00",
    borderWidth: 3
  },
  topLeft: {
    top: 0,
    left: 0,
    borderRightWidth: 0,
    borderBottomWidth: 0
  },
  topRight: {
    top: 0,
    right: 0,
    borderLeftWidth: 0,
    borderBottomWidth: 0
  },
  bottomLeft: {
    bottom: 0,
    left: 0,
    borderRightWidth: 0,
    borderTopWidth: 0
  },
  bottomRight: {
    bottom: 0,
    right: 0,
    borderLeftWidth: 0,
    borderTopWidth: 0
  },
  bottomOverlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.6)",
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 20
  },
  instructionText: {
    color: "#fff",
    fontSize: 16,
    textAlign: "center",
    marginBottom: 30
  },
  cancelButton: {
    backgroundColor: "rgba(255,255,255,0.2)",
    paddingHorizontal: 30,
    paddingVertical: 12,
    borderRadius: 25,
    borderWidth: 1,
    borderColor: "#fff"
  },
  cancelButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600"
  },
  permissionContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 40
  },
  permissionText: {
    color: "#fff",
    fontSize: 18,
    textAlign: "center",
    marginVertical: 20
  },
  permissionButton: {
    backgroundColor: "#007AFF",
    paddingHorizontal: 30,
    paddingVertical: 15,
    borderRadius: 25,
    marginBottom: 20
  },
  permissionButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600"
  }
});

export default BarcodeScanner;
