import { ActivityIndicator, TouchableOpacity, View } from "react-native";
import Typography from "@/components/ui/typography";
import Icon from "@/components/ui/app-icon";
import Stack from "@/components/ui/stack";
import useTheme from "@/hooks/useTheme";
import { IconBase } from "@/types/interface";
import { LinearGradient } from "expo-linear-gradient";

interface ModalItemProps extends IconBase {
  title: string;
  description: string;
  onPress: () => void;
  variant?: "solid" | "ghost" | "light" | "bordered";
  color?: string;
  iconSize?: number;
  disabled?: boolean;
  loading?: boolean;
}

export default function ModalItems({
  variant = "light",
  color = "white",
  description,
  onPress,
  library,
  title,
  name,
  iconSize = 24,
  disabled = false,
  loading = false,
}: ModalItemProps) {
  const { sizes } = useTheme();

  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={disabled || loading}
      activeOpacity={0.75}
      style={{
        flexDirection: "row",
        alignItems: "center",
        gap: 16,
        paddingVertical: 16,
        paddingHorizontal: 20,
        width: "100%",
        marginBottom: 10,
        borderRadius: 24,
        borderWidth: 1,
        borderColor: "rgba(255, 255, 255, 0.3)",
        overflow: "hidden",
      }}
    >
      <LinearGradient
        colors={["#1B1A22", "#121117"]}
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 0,
          bottom: 0,
        }}
        locations={[0.1, 1.0]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
      />
      <View style={{ width: iconSize + 4, alignItems: "center" }}>
        {loading ? (
          <ActivityIndicator size="small" color={color} />
        ) : (
          <Icon
            variant={variant}
            name={name}
            library={library || "MaterialIcons"}
            color={color}
            size={iconSize}
          />
        )}
      </View>
      <View style={{ flex: 1 }}>
        <Stack gap={2}>
          <Typography
            fontSize={sizes.md}
            customStyles={{ fontWeight: "bold", color: "white" }}
          >
            {title}
          </Typography>
          <Typography
            fontSize={sizes.sm}
            customStyles={{ color: "rgba(255, 255, 255, 0.6)" }}
          >
            {description}
          </Typography>
        </Stack>
      </View>
    </TouchableOpacity>
  );
}
