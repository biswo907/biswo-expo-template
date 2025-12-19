// src/constants/snackbarConstants.ts

// 1. The Types (for logic)
export const SNACKBAR_STATUS = {
  SUCCESS: "success",
  ERROR: "error",
  WARNING: "warning",
  INFO: "info"
} as const;

// 2. The Messages (only for the toast popup)
export const SNACKBAR_MSG = {
  // global / generic
  global: {
    ERROR: "Something went wrong. Please try again.",
    NETWORK: "Internet connection failed.",
    WARNING: "Please check your details."
  },

  // feature specific
  product: {
    DELETE_SUCCESS: "Product deleted successfully!",
    UPDATE_SUCCESS: "Product updated successfully!",
    FAIL: "Could not complete the product action."
  },

  auth: {
    LOGOUT: "Logged out successfully.",
    LOGIN: "Logged in successfully."
  }
} as const;
