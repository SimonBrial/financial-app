import React from "react";
import { View, ViewStyle } from "react-native";
import * as LucideIcons from "lucide-react-native";
import useTheme from "@/hooks/useTheme";
import { IconProps } from "@/types/interface";
import { IconVariant } from "@/types/type";

// Mapa de equivalencias para nombres heredados de Ionicons / MaterialIcons /
// MaterialCommunityIcons / FontAwesome hacia íconos válidos de lucide-react-native.
const ICON_ALIASES: Record<string, string> = {
  // Navegación y acciones
  add: "Plus",
  apps: "LayoutGrid",
  "arrow-down-circle": "CircleArrowDown",
  "arrow-up-circle": "CircleArrowUp",
  backspace: "Delete",
  category: "LayoutGrid",
  checkmark: "Check",
  "checkmark-circle": "CircleCheck",
  "chevron-back": "ChevronLeft",
  "chevron-forward": "ChevronRight",
  close: "X",
  "dots-vertical": "EllipsisVertical",
  edit: "Pencil",
  "information-circle": "Info",
  "reorder-three": "Menu",
  "save-alt": "Save",
  "share-social": "Share2",
  "swap-horizontal": "ArrowLeftRight",
  warning: "TriangleAlert",
  // Tema y estados
  "emoji-events": "Trophy",
  sunny: "Sun",
  // Fecha, hora, documentos, ubicación
  "location-off": "MapPinOff",
  "location-on": "MapPin",
  "map-marker": "MapPin",
  "my-location": "LocateFixed",
  reader: "FileText",
  time: "Clock",
  // Alimentación y compras
  basket: "ShoppingBasket",
  cafe: "Coffee",
  cart: "ShoppingCart",
  cupcake: "Cake",
  "fast-food": "Utensils",
  food: "Utensils",
  "ice-cream": "IceCreamCone",
  restaurant: "UtensilsCrossed",
  "silverware-fork-knife": "Utensils",
  // Vivienda y servicios
  bank: "Landmark",
  construction: "HardHat",
  fire: "Flame",
  flash: "Zap",
  heating: "Flame",
  lightning: "Zap",
  opacity: "Droplet",
  tools: "Wrench",
  water: "Droplet",
  "water-pump": "Droplets",
  // Transporte y vehículos
  airplane: "Plane",
  "airplane-ticket": "Ticket",
  "car-cog": "Wrench",
  "car-repair": "Wrench",
  "car-wash": "Car",
  "card-account-details": "IdCard",
  "directions-car": "Car",
  engine: "Cog",
  "gas-station": "Fuel",
  "shield-car": "ShieldCheck",
  subway: "TrainFront",
  train: "TrainFront",
  "transit-connection": "Route",
  // Finanzas y cripto
  cash: "Banknote",
  "cash-multiple": "Banknote",
  "currency-btc": "Bitcoin",
  "currency-usd": "DollarSign",
  payments: "Banknote",
  safe: "Vault",
  // Salud y bienestar
  "content-cut": "Scissors",
  doctor: "Stethoscope",
  "face-man-shaving": "Sparkles",
  fitness: "Dumbbell",
  "medical-bag": "BriefcaseMedical",
  medkit: "BriefcaseMedical",
  run: "Footprints",
  spa: "Flower2",
  "weight-lifter": "Dumbbell",
  // Educación y productividad
  certificate: "Award",
  "clipboard-text": "ClipboardList",
  school: "GraduationCap",
  // Entretenimiento y viajes
  "game-controller": "Gamepad2",
  "gamepad-variant": "Gamepad2",
  hiking: "Mountain",
  "image-filter-hdr": "MountainSnow",
  passport: "BookOpen",
  "play-circle": "CirclePlay",
  steam: "Gamepad2",
  television: "Tv",
  terrain: "Mountain",
  tree: "TreePine",
  youtube: "Play",
  // Familia y mascotas
  "baby-carriage": "Baby",
  "human-child": "User",
  paw: "PawPrint",
  "pet-can": "Bone",
  // Tecnología y desarrollo
  api: "Webhook",
  cellphone: "Smartphone",
  "code-braces": "Code",
  "router-wireless": "Router",
};

// Convierte nombres en formato kebab-case o lowercase ("check-circle", "home") a PascalCase ("CheckCircle", "Home")
function formatIconName(name: string): string {
  if (!name) return "HelpCircle";
  return name.replace(/(^\w|-\w)/g, (m) => m.replace("-", "").toUpperCase());
}

function resolveLucideIcon(name: string) {
  const icons = LucideIcons as Record<string, any>;
  if (!name) return LucideIcons.HelpCircle;

  const normalized = name.trim().toLowerCase();
  const baseName = normalized.replace(/-(outline|sharp)$/, "");

  // 1. Buscar primero en el mapa de equivalencias (exacto o sin sufijo -outline/-sharp)
  const aliased = ICON_ALIASES[normalized] || ICON_ALIASES[baseName];
  if (aliased && icons[aliased]) {
    return icons[aliased];
  }

  // 2. Buscar directamente en lucide-react-native (PascalCase, sin sufijo o exacto)
  return (
    icons[formatIconName(name)] ||
    icons[formatIconName(baseName)] ||
    icons[name] ||
    LucideIcons.HelpCircle
  );
}

export default function Icon({
  color,
  rounded = false,
  variant = "solid",
  name = "Home",
  size = 24,
  padding = 8,
  bgStyle,
  style,
}: IconProps) {
  const { sizes, theme } = useTheme();

  // Obtenemos el ícono de lucide-react-native
  const IconComponent = resolveLucideIcon(name);

  const variantStyles: Record<IconVariant, ViewStyle> = {
    light: {
      backgroundColor: "transparent",
      borderWidth: 0,
      padding: 0,
    },
    solid: {
      backgroundColor: theme.t20,
      borderWidth: 0,
    },
    bordered: {
      backgroundColor: "transparent",
      borderWidth: 1,
      borderColor: theme.t100,
    },
    ghost: {
      backgroundColor: color ? `${color}33` : theme.t20,
      borderWidth: 0,
    },
  };

  const iconColor =
    variant === "light"
      ? color || "white"
      : variant === "ghost"
        ? color || theme.t100
        : theme.t100;

  const containerStyles = [
    {
      display: "flex" as const,
      alignItems: "center" as const,
      justifyContent: "center" as const,
      padding: variant === "light" ? 0 : padding,
      borderRadius: rounded ? 999 : sizes.xxs,
    },
    variantStyles[variant],
    bgStyle,
  ];

  return (
    <View style={containerStyles}>
      <IconComponent
        size={size}
        color={iconColor}
        style={style}
        strokeWidth={2}
      />
    </View>
  );
}
