import { rf } from "@/src/utils/responsive";
import {
  AntDesign,
  EvilIcons,
  Feather,
  MaterialIcons
} from "@expo/vector-icons";
import React from "react";

// Shared icon props
export interface IconProps {
  size?: number;
  color?: string;
  style?: any;
}

// SEPARATE: Arrow Up
const ArrowUpIcon: React.FC<IconProps> = ({
  size = 18,
  color = "#777",
  style
}) => (
  <MaterialIcons
    name="keyboard-arrow-up"
    size={rf(size)}
    color={color}
    style={style}
  />
);

// SEPARATE: Arrow Down
const ArrowDownIcon: React.FC<IconProps> = ({
  size = 18,
  color = "#777",
  style
}) => (
  <MaterialIcons
    name="keyboard-arrow-down"
    size={rf(size)}
    color={color}
    style={style}
  />
);

const ArrowLeftIcon: React.FC<IconProps> = ({
  size = 20,
  color = "#777",
  style
}) => (
  <MaterialIcons
    name="keyboard-arrow-left"
    size={rf(size)}
    color={color}
    style={style}
  />
);

// Close icon
const CloseIcon: React.FC<IconProps> = ({
  size = 14,
  color = "#FFF",
  style
}) => <AntDesign name="close" size={rf(size)} color={color} style={style} />;

// Search icon
const SearchIcon: React.FC<IconProps> = ({
  size = 20,
  color = "#777",
  style
}) => <EvilIcons name="search" size={rf(size)} color={color} style={style} />;

// Check icon
const CheckIcon: React.FC<IconProps> = ({
  size = 20,
  color = "green",
  style
}) => <EvilIcons name="check" size={rf(size)} color={color} style={style} />;

// No item icon
const NoItemIcon: React.FC<IconProps> = ({
  size = 26,
  color = "#888",
  style
}) => (
  <MaterialIcons name="mood-bad" size={rf(size)} color={color} style={style} />
);

// PLUS icon
const PlusIcon: React.FC<IconProps> = ({
  size = 20,
  color = "#000",
  style
}) => <Feather name="plus" size={rf(size)} color={color} style={style} />;

// BACK icon
const BackIcon: React.FC<IconProps> = ({
  size = 22,
  color = "#000",
  style
}) => (
  <AntDesign name="arrow-left" size={rf(size)} color={color} style={style} />
);

// LOGOUT icon
const LogoutIcon: React.FC<IconProps> = ({
  size = 22,
  color = "#d9534f",
  style
}) => <AntDesign name="logout" size={rf(size)} color={color} style={style} />;

// -----------------------
// EXPORT AS SINGLE OBJECT
// -----------------------
export const AppIcon = {
  ArrowUpIcon,
  ArrowDownIcon,
  ArrowLeftIcon,
  CloseIcon,
  SearchIcon,
  CheckIcon,
  NoItemIcon,
  PlusIcon,
  BackIcon,
  LogoutIcon
};

export default AppIcon;
