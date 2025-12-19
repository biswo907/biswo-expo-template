import { Feather } from "@expo/vector-icons";
import { router } from "expo-router";
import React, { useState } from "react";
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  View
} from "react-native";

// --- Custom Components & Utils ---
import PageWrapper from "@/src/shared/PageWrapper";
import { rf, rs } from "@/src/utils/responsive";

// --- Contexts ---
import { SNACKBAR_STATUS } from "@/src/constants/snackbarConstants";
import { useAuth } from "@/src/contexts/AuthContext";
import { useSnackbar } from "@/src/contexts/SnackbarContext";
import { useLoginMutation } from "@/src/service/auth/auth.mutations";
import AppInput from "@/src/shared/AppInput";
import { AppText } from "@/src/shared/AppText";
import { getApiErrorMessage } from "@/src/utils/getApiErrorMessage";

export default function LoginScreen({ onToggle }: { onToggle: () => void }) {
  const { login } = useAuth();
  const { showSnackbar } = useSnackbar();

  // Local state
  const [email, setEmail] = useState("superadmin@mmg.com");
  const [password, setPassword] = useState("Admin@123");
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<{ email?: string; password?: string }>(
    {}
  );

  const { mutate: loginMutation, isPending } = useLoginMutation();

  const handleLogin = () => {
    // 🔍 Basic Validation
    const newErrors: { email?: string; password?: string } = {};

    if (!email.trim()) newErrors.email = "Email is required";
    if (!password.trim()) newErrors.password = "Password is required";

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      showSnackbar("Please check the fields", SNACKBAR_STATUS.ERROR);
      return;
    }

    setErrors({});

    // 🔐 Call Login API via React Query
    loginMutation(
      { email, password },
      {
        onSuccess: () => {
          showSnackbar("Login Successful", SNACKBAR_STATUS.SUCCESS);
          router.replace("/(auth)");
        },
        onError: (err) => {
          showSnackbar(
            getApiErrorMessage(err ?? "Login Failed"),
            SNACKBAR_STATUS.ERROR
          );
        }
      }
    );
  };

  const handleLogin2 = async () => {
    // Basic Validation
    const newErrors: { email?: string; password?: string } = {};
    if (!email.trim()) newErrors.email = "Email is required";
    if (!password.trim()) newErrors.password = "Password is required";

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      showSnackbar("Please check the fields", SNACKBAR_STATUS.ERROR);
      return;
    }

    setErrors({});
    setLoading(true);

    setTimeout(async () => {
      try {
        const userData = {
          email: "biswo@gmail.com",
          userId: "user_id_001",
          role: "storemanager"
        };
        const token = "This is My Token @Biswo";

        await login(userData, token);
        router.replace("/(auth)");
        showSnackbar("Login Successful", SNACKBAR_STATUS.SUCCESS);
      } catch {
        showSnackbar("Login Failed", SNACKBAR_STATUS.ERROR);
      } finally {
        setLoading(false);
      }
    }, 1500);
  };

  return (
    <PageWrapper style={{ backgroundColor: "#F3F4F6" }}>
      <View style={styles.backgroundContainer}>
        <KeyboardAvoidingView
          behavior={Platform.OS === "ios" ? "padding" : "height"}
          style={styles.keyboardView}
        >
          <ScrollView
            contentContainerStyle={styles.scrollContent}
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
          >
            {/* --- Attractive Card --- */}
            <View style={styles.card}>
              {/* Header Section */}
              <View style={styles.header}>
                <View style={styles.logoPlaceholder}>
                  <Feather name="zap" size={rf(28)} color="#4F46E5" />
                </View>
                <AppText weight="bold" style={styles.title}>
                  Welcome Back
                </AppText>
                <AppText weight="regular" style={styles.subtitle}>
                  Please sign in to your account
                </AppText>
              </View>

              {/* Form Section */}
              <View style={styles.form}>
                {/* Email Input */}
                <AppInput
                  label="Email Address"
                  placeholder="name@example.com"
                  value={email}
                  onChangeText={(text) => {
                    setEmail(text);
                    if (errors.email)
                      setErrors({ ...errors, email: undefined });
                  }}
                  keyboardType="email-address"
                  autoCapitalize="none"
                  error={errors.email}
                  leftComponent={
                    <Feather name="mail" size={rf(18)} color="#9CA3AF" />
                  }
                />

                {/* Password Input */}
                <AppInput
                  label="Password"
                  placeholder="Enter your password"
                  value={password}
                  onChangeText={(text) => {
                    setPassword(text);
                    if (errors.password)
                      setErrors({ ...errors, password: undefined });
                  }}
                  isPassword={true}
                  error={errors.password}
                  leftComponent={
                    <Feather name="lock" size={rf(18)} color="#9CA3AF" />
                  }
                  containerStyle={{ marginTop: rs(10) }}
                />

                {/* Login Button */}
                <TouchableOpacity
                  style={styles.button}
                  onPress={handleLogin}
                  activeOpacity={0.8}
                  disabled={isPending}
                >
                  {isPending ? (
                    <ActivityIndicator color="#FFF" />
                  ) : (
                    <AppText weight="bold" style={styles.buttonText}>
                      Sign In
                    </AppText>
                  )}
                </TouchableOpacity>
              </View>

              {/* Footer (Optional Link) */}
              {/* <View style={styles.footer}>
                 <AppText style={styles.footerText}>Don't have an account? </AppText>
                 <TouchableOpacity onPress={onToggle}>
                   <AppText weight="bold" style={styles.linkText}>Register</AppText>
                 </TouchableOpacity>
               </View> 
               */}
            </View>
          </ScrollView>
        </KeyboardAvoidingView>
      </View>
    </PageWrapper>
  );
}

const styles = StyleSheet.create({
  backgroundContainer: {
    flex: 1,
    backgroundColor: "#F3F4F6" // Light gray background
  },
  keyboardView: {
    flex: 1
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: "center",
    padding: rs(20),
    paddingBottom: rs(40)
  },

  // --- CARD STYLES ---
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: rs(16),
    padding: rs(20),
    paddingVertical: rs(32),
    width: "100%",
    maxWidth: rs(400),
    alignSelf: "center",
    // Soft Shadow
    shadowColor: "#000",
    shadowOffset: { width: 0, height: rs(10) },
    shadowOpacity: 0.08,
    shadowRadius: rs(20),
    elevation: 4
  },

  // Header
  header: {
    alignItems: "center",
    marginBottom: rs(32)
  },
  logoPlaceholder: {
    width: rs(60),
    height: rs(60),
    borderRadius: rs(18),
    backgroundColor: "#EEF2FF", // Very light indigo
    justifyContent: "center",
    alignItems: "center",
    marginBottom: rs(16)
  },
  title: {
    fontSize: rf(24),
    color: "#111827",
    marginBottom: rs(8)
  },
  subtitle: {
    fontSize: rf(14),
    color: "#6B7280",
    textAlign: "center"
  },

  // Form
  form: {
    marginBottom: rs(24)
  },

  // Button
  button: {
    height: rs(52), // Matches input height usually
    backgroundColor: "#4F46E5",
    borderRadius: rs(14),
    justifyContent: "center",
    alignItems: "center",
    marginTop: rs(24),
    shadowColor: "#4F46E5",
    shadowOffset: { width: 0, height: rs(4) },
    shadowOpacity: 0.3,
    shadowRadius: rs(8),
    elevation: 4
  },
  buttonText: {
    color: "#FFFFFF",
    fontSize: rf(16)
  },

  // Footer
  footer: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    marginTop: rs(8)
  },
  footerText: {
    fontSize: rf(14),
    color: "#6B7280"
  },
  linkText: {
    fontSize: rf(14),
    color: "#4F46E5"
  }
});
