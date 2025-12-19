import LoginScreen from "@/src/modules/common/auth/Login";
import SignUpScreen from "@/src/modules/common/auth/Signup";
import React, { useState } from "react";
import { View } from "react-native";

type TabOption = "LogIn" | "SignUp";

export default function Auth() {
  const [currentTab, setCurrentTab] = useState<TabOption>("LogIn");

  return (
    <View style={{ flex: 1 }}>
      {currentTab === "LogIn" ? (
        <LoginScreen onToggle={() => setCurrentTab("SignUp")} />
      ) : (
        <SignUpScreen onToggle={() => setCurrentTab("LogIn")} />
      )}
    </View>
  );
}
