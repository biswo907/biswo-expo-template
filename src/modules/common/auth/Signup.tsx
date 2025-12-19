import React from "react";
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  View
} from "react-native";

import { SNACKBAR_STATUS } from "@/src/constants/snackbarConstants";
import { useAuth } from "@/src/contexts/AuthContext";
import { useSnackbar } from "@/src/contexts/SnackbarContext";

import AppButton from "@/src/shared/AppButton";
import { AppText } from "@/src/shared/AppText";
import PageWrapper from "@/src/shared/PageWrapper";
import { router } from "expo-router";

export default function SignUpScreen({ onToggle }: { onToggle: () => void }) {
  const { login } = useAuth();
  const { showSnackbar } = useSnackbar();

  const handleLogin = async () => {
    setTimeout(async () => {
      try {
        const userData = {
          email: "biswo@gmail.com",
          userId: "user_id_001",
          role: "user"
        };

        const token = "This is My Token @Biswo";

        await login(userData, token);
        router.replace("/(auth)");

        showSnackbar("Login Successful", SNACKBAR_STATUS.SUCCESS);
      } catch {
        showSnackbar("Login Failed", SNACKBAR_STATUS.ERROR);
      } finally {
      }
    }, 1500);
  };

  return (
    <PageWrapper>
      <View style={styles.mainContainer}>
        <KeyboardAvoidingView
          behavior={Platform.OS === "ios" ? "padding" : "height"}
          style={{ flex: 1 }}
        >
          <ScrollView
            contentContainerStyle={styles.scrollContent}
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
          >
            <AppButton
              title={"Sign up"}
              onPress={handleLogin}
              style={styles.loginBtn}
              textStyle={{ fontWeight: "700", color: "white" }}
            />

            <TouchableOpacity onPress={onToggle}>
              <AppText style={styles.footerText}>
                Already have an account?{" "}
                <AppText style={styles.linkHighlight}>Login</AppText>
              </AppText>
            </TouchableOpacity>
          </ScrollView>
        </KeyboardAvoidingView>
      </View>
    </PageWrapper>
  );
}

const styles = StyleSheet.create({
  mainContainer: {
    flex: 1
  },
  scrollContent: {
    padding: 20,
    justifyContent: "center",
    minHeight: "100%"
  },
  loginBtn: {
    borderRadius: 12,
    backgroundColor: "red"
  },
  footerText: {
    fontSize: 15,
    marginTop: 20
  },
  linkHighlight: {
    fontWeight: "800"
  }
});
