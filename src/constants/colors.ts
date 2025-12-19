/**
 * ============================================
 * GLOBAL COLOR CONSTANTS
 * ============================================
 * Single source of truth for all colors
 * Brand Primary: #1A73E8
 * ============================================
 */

const COLORS = {
  /* ------------------------------------------
   * BRAND / PRIMARY
   * ------------------------------------------ */
  PRIMARY: "#1A73E8", // Brand Blue
  PRIMARY_LIGHT: "#E8F1FF", // Soft Blue Backgrounds
  PRIMARY_DARK: "#1558B0", // Pressed / Active States

  /* ------------------------------------------
   * BACKGROUND
   * ------------------------------------------ */
  BACKGROUND: "#F5F9FF", // App Background
  BACKGROUND_LIGHT: "#FFFFFF",
  BACKGROUND_DARK: "#0F172A",
  SURFACE: "#FFFFFF",

  /* ------------------------------------------
   * TEXT
   * ------------------------------------------ */
  TEXT_PRIMARY: "#1F2937", // Main text
  TEXT_SECONDARY: "#4B5563", // Sub text
  TEXT_MUTED: "#9CA3AF", // Placeholder / hints
  TEXT_LIGHT: "#FFFFFF",
  TEXT_DARK: "#111827",

  /* ------------------------------------------
   * BORDER / DIVIDER
   * ------------------------------------------ */
  BORDER: "#E5E7EB",
  BORDER_LIGHT: "#F1F5F9",
  BORDER_DARK: "#334155",

  /* ------------------------------------------
   * STATUS COLORS
   * ------------------------------------------ */
  SUCCESS: "#16A34A",
  WARNING: "#F59E0B",
  ERROR: "#DC2626",
  INFO: "#2563EB",
  PENDING: "#6366F1",

  /* ------------------------------------------
   * UI STATES
   * ------------------------------------------ */
  DISABLED: "#CBD5E1",
  PLACEHOLDER: "#94A3B8",
  OVERLAY: "rgba(0, 0, 0, 0.55)",

  /* ------------------------------------------
   * ICONS
   * ------------------------------------------ */
  ICON_PRIMARY: "#1A73E8",
  ICON_MUTED: "#9CA3AF",
  ICON_LIGHT: "#FFFFFF",

  /* ------------------------------------------
   * SHADOW / ACCENT
   * ------------------------------------------ */
  SHADOW: "#000000",
  ACCENT: "#1A73E8"
} as const;

export default COLORS;
