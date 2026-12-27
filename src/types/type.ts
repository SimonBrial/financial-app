type IconLibrary =
  | "Lucide"
  | "MaterialCommunityIcons"
  | "MaterialIcons"
  | "FontAwesome5"
  | "FontAwesome6"
  | "FontAwesome"
  | "AntDesign"
  | "Ionicons"
  | "Feather";

type PrimitiveVariants =
  | "filled"
  | "bordered"
  | "ghost"
  | "light"
  | "flat"
  | "glow"
  | "gradient";

type BasesSize = "sm" | "md" | "lg";

type FilterKey = "Week" | "Month" | "Year";

type IconVariant = "solid" | "bordered" | "ghost" | "light";

type BankNameTypes =
  | "payoneer"
  | "banesco"
  | "mercantil"
  | "bdv"
  | "provincial"
  | "paypal";

type GoalStatus = "Completed" | "In Progress" | "New";

export type {
  PrimitiveVariants,
  BankNameTypes,
  IconLibrary,
  IconVariant,
  GoalStatus,
  BasesSize,
  FilterKey,
};
