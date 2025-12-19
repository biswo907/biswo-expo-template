import React from "react";
import { Text, View } from "react-native";
// Import whichever icon sets you want
import { Feather, FontAwesome } from "@expo/vector-icons";

import GlobalTabView from "@/src/components/GlobalTabView";
import StoreDashboard from "@/src/modules/StoreManager/Dashboard/StoreDashboard";
import AllocatedGrnScreen from "@/src/modules/StoreManager/Grn/AllocatedGrn";
import VerifiedGrnScreen from "@/src/modules/StoreManager/Grn/VerifiedGrn";
import ProfileScreen from "@/src/modules/StoreManager/Profile/Profile";

export default function Storekeeper() {
  const CartScreen = () => (
    <View>
      <Text>Cart Content</Text>
    </View>
  );

  return (
    <GlobalTabView
      tabs={[
        {
          id: "1",
          label: "Home",
          icon: ({ color, size }) => (
            <FontAwesome name="home" size={size} color={color} />
          ),
          component: false ? CartScreen : StoreDashboard
        },
        {
          id: "2",
          label: "Grn",
          icon: ({ color, size }) => (
            <Feather name="dribbble" size={size} color={color} />
          ),
          component: VerifiedGrnScreen
        },
        {
          id: "3",
          label: "Cart",
          icon: ({ color, size }) => (
            <Feather name="search" size={size} color={color} />
          ),
          component: AllocatedGrnScreen
        },
        {
          id: "4",
          label: "Profile",
          icon: ({ color, size }) => (
            <Feather name="user" size={size} color={color} />
          ),
          component: ProfileScreen
        }
      ]}
    />
  );
}
