import { hp, rf, wp } from "@/src/utils/responsive";
import React, { useState } from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import AppCheckbox from "./common/AppCheckbox";
import AppModal from "./common/AppModal";

interface AppTncProps {
  checked: boolean;
  onToggle: (newValue: boolean) => void;
  termsContent?: string;
}

const AppTnc: React.FC<AppTncProps> = ({ checked, onToggle, termsContent }) => {
  const [isModalVisible, setIsModalVisible] = useState(false);

  const defaultTerms = [
    {
      id: 1,
      title: "Introduction",
      content:
        "Welcome to our application. By accessing or using our app, you agree to be bound by these terms."
    },
    {
      id: 2,
      title: "Usage",
      content:
        "You agree to use the app only for lawful purposes. You are prohibited from violating any laws in your jurisdiction."
    },
    {
      id: 3,
      title: "Privacy",
      content:
        "Your privacy is important to us. Please review our Privacy Policy to understand how we collect and use your data."
    },
    {
      id: 4,
      title: "Termination",
      content:
        "We reserve the right to terminate or suspend access to our service immediately, without prior notice, for any reason whatsoever."
    },
    {
      id: 5,
      title: "Changes",
      content: "We reserve the right to modify these terms at any time."
    }
  ];

  return (
    <View style={styles.container}>
      {/* Checkbox Section */}
      <View style={styles.row}>
        <AppCheckbox checked={checked} onPress={() => onToggle(!checked)} />

        <View style={styles.textContainer}>
          <Text style={styles.text}>
            I accept the{" "}
            <Text style={styles.link} onPress={() => setIsModalVisible(true)}>
              Terms and Conditions
            </Text>{" "}
            and Privacy Policy.
          </Text>
        </View>
      </View>

      {/* Modal */}
      <AppModal
        visible={isModalVisible}
        onClose={() => setIsModalVisible(false)}
        title="Terms of Service"
      >
        {(termsContent || defaultTerms)?.map((item: any) => (
          <View key={item.id} style={{ marginBottom: hp(2) }}>
            <Text style={[styles.modalText, { fontWeight: "700" }]}>
              {item.id}. {item.title}
            </Text>
            <Text style={styles.modalText}>{item.content}</Text>
          </View>
        ))}

        <TouchableOpacity
          style={styles.agreeButton}
          onPress={() => {
            onToggle(true);
            setIsModalVisible(false);
          }}
        >
          <Text style={styles.agreeButtonText}>I Agree</Text>
        </TouchableOpacity>
      </AppModal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginVertical: hp(1.5)
  },
  row: {
    flexDirection: "row",
    alignItems: "flex-start"
  },
  textContainer: {
    flex: 1,
    marginLeft: wp(3),
    marginTop: hp(0.5)
  },
  text: {
    fontSize: rf(13),
    color: "#666",
    lineHeight: rf(20)
  },
  link: {
    color: "#1A1A1A",
    fontWeight: "700",
    textDecorationLine: "underline",
    fontSize: rf(13)
  },
  modalText: {
    fontSize: rf(14),
    color: "#333",
    lineHeight: rf(22)
  },
  agreeButton: {
    backgroundColor: "#D4F15D",
    paddingVertical: hp(1.8),
    borderRadius: rf(12),
    alignItems: "center",
    marginVertical: hp(1.5)
  },
  agreeButtonText: {
    fontSize: rf(15),
    fontWeight: "600",
    color: "#1A1A1A"
  }
});

export default AppTnc;
