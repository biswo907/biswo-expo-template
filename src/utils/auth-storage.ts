import AsyncStorage from "@react-native-async-storage/async-storage";
import { Platform } from "react-native";

export const STORAGE_KEYS = {
  USER_PROFILE: "@Radiants:User",
  ACCESS_TOKEN: "@Radiants:AccessToken"
  // Easy to add more later:
  // THEME: "@Karbaar:Theme",
  // LANGUAGE: "@Karbaar:Language"
};

export const storage = {
  async set(key: string, value: any) {
    try {
      const jsonValue = JSON.stringify(value);
      if (Platform.OS === "web") {
        // WEB: Use LocalStorage
        localStorage.setItem(key, jsonValue);
      } else {
        // MOBILE: Use AsyncStorage
        await AsyncStorage.setItem(key, jsonValue);
      }
    } catch (e) {
      console.error("Storage Save Error", e);
    }
  },

  async get(key: string) {
    try {
      let jsonValue = null;
      if (Platform.OS === "web") {
        jsonValue = localStorage.getItem(key);
      } else {
        jsonValue = await AsyncStorage.getItem(key);
      }
      return jsonValue != null ? JSON.parse(jsonValue) : null;
    } catch (e) {
      console.error("Storage Get Error", e);
      return null;
    }
  },

  async remove(key: string) {
    try {
      if (Platform.OS === "web") {
        localStorage.removeItem(key);
      } else {
        await AsyncStorage.removeItem(key);
      }
    } catch (e) {
      console.error("Storage Remove Error", e);
    }
  }
};
