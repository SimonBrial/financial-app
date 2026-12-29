import React, { useState } from "react";
import {
  TextInputProps,
  StyleSheet,
  TextInput,
  ViewStyle,
  TextStyle,
  Pressable,
  View,
  Text,
} from "react-native";
import Icon from "@/components/ui/app-icon";
import useTheme from "../../hooks/useTheme";

export function getStandardInputTheme(isDark: boolean, _accentColor?: string) {
  return {
    textPrimary: isDark ? "#FFFFFF" : "#111827",
    placeholderColor: isDark ? "rgba(255, 255, 255, 0.5)" : "#6B7280",
    inputBg: isDark ? "rgba(16, 15, 20, 0.72)" : "rgba(255, 255, 255, 0.88)",
    inputBorder: isDark ? "rgba(255, 255, 255, 0.14)" : "#D1D5DB",
    inputBorderFocused: isDark ? "rgba(255, 255, 255, 0.36)" : "#9CA3AF",
    dropdownListBg: isDark ? "#100F14" : "#FFFFFF",
    dropdownActiveBg: isDark
      ? "rgba(255, 255, 255, 0.08)"
      : "rgba(0, 0, 0, 0.05)",
  };
}

export interface InputProps extends Omit<TextInputProps, "size"> {
  label?: string;
  required?: boolean;
  size?: "sm" | "md" | "lg";
  iconName?: string;
  iconLibrary?: any;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  containerStyle?: ViewStyle;
  inputContainerStyle?: ViewStyle;
  onInfoPress?: () => void;
  onPress?: () => void;
}

export default function InputText({
  placeholderTextColor,
  iconLibrary = "Ionicons",
  multiline = false,
  required = false,
  containerStyle,
  inputContainerStyle,
  onChangeText,
  size = "md",
  placeholder,
  onInfoPress,
  iconName,
  leftIcon,
  rightIcon,
  label,
  value,
  style,
  onPress,
  onFocus,
  onBlur,
  accessibilityLabel,
  ...rest
}: InputProps) {
  const { isDark, theme } = useTheme();
  const [isFocused, setIsFocused] = useState(false);

  // Paleta estandarizada basada en el modelo de Login
  const {
    textPrimary,
    placeholderColor: defaultPlaceholderColor,
    inputBg,
    inputBorder,
    inputBorderFocused,
  } = getStandardInputTheme(isDark, theme.t100);
  const resolvedPlaceholderColor =
    placeholderTextColor ?? defaultPlaceholderColor;

  // Mapeo de tamaños basado en el modelo de Login (md = 54px, radius 14, paddingH 16)
  const heightStyles: Record<"sm" | "md" | "lg", ViewStyle> = {
    sm: { height: 44, borderRadius: 12, paddingHorizontal: 14, gap: 10 },
    md: { height: 54, borderRadius: 14, paddingHorizontal: 16, gap: 12 },
    lg: { height: 60, borderRadius: 16, paddingHorizontal: 18, gap: 12 },
  };

  const textStyles: Record<"sm" | "md" | "lg", TextStyle> = {
    sm: { fontSize: 14 },
    md: { fontSize: 15 },
    lg: { fontSize: 17 },
  };

  const iconSizes: Record<"sm" | "md" | "lg", number> = {
    sm: 16,
    md: 18,
    lg: 22,
  };

  const WrapperComponent = onPress ? Pressable : View;

  return (
    <View style={[styles.mainContainer, containerStyle]}>
      {/* Label section */}
      {label && (
        <View style={styles.labelContainer}>
          <View style={styles.labelRow}>
            <Text style={[styles.labelText, { color: textPrimary }]}>
              {label}
            </Text>
            {required && <Text style={styles.requiredAsterisk}>*</Text>}
          </View>
          {onInfoPress && (
            <Pressable
              onPress={onInfoPress}
              style={styles.infoIcon}
              hitSlop={8}
              accessibilityLabel={`More info about ${label}`}
            >
              <Icon
                name="info"
                library="Ionicons"
                size={16}
                color={resolvedPlaceholderColor as string}
                variant="light"
              />
            </Pressable>
          )}
        </View>
      )}

      {/* Input wrapper */}
      <WrapperComponent
        style={[
          styles.inputWrapper,
          heightStyles[size],
          {
            backgroundColor: inputBg,
            borderColor: isFocused ? inputBorderFocused : inputBorder,
          },
          multiline && {
            height: "auto",
            minHeight: size === "sm" ? 84 : size === "md" ? 104 : 124,
            paddingVertical: 14,
            alignItems: "flex-start",
          },
          inputContainerStyle,
        ]}
        onPress={onPress}
      >
        {leftIcon ? (
          leftIcon
        ) : iconName ? (
          <Icon
            name={iconName}
            library={iconLibrary}
            size={iconSizes[size]}
            color={resolvedPlaceholderColor as string}
            variant="light"
          />
        ) : null}

        <TextInput
          style={[
            styles.textInput,
            textStyles[size],
            { color: textPrimary },
            multiline && { textAlignVertical: "top" },
            style,
          ]}
          placeholder={placeholder}
          placeholderTextColor={resolvedPlaceholderColor}
          value={value}
          onChangeText={onChangeText}
          multiline={multiline}
          editable={onPress ? false : rest.editable}
          pointerEvents={onPress ? "none" : undefined}
          accessibilityLabel={accessibilityLabel ?? label ?? placeholder}
          onFocus={(e) => {
            setIsFocused(true);
            onFocus?.(e);
          }}
          onBlur={(e) => {
            setIsFocused(false);
            onBlur?.(e);
          }}
          {...rest}
        />

        {rightIcon ? rightIcon : null}
      </WrapperComponent>
    </View>
  );
}

const styles = StyleSheet.create({
  mainContainer: {
    width: "100%",
  },
  labelContainer: {
    flexDirection: "row",
    marginBottom: 8,
    alignItems: "center",
    justifyContent: "space-between",
  },
  labelRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  labelText: {
    fontSize: 14,
    fontWeight: "500",
  },
  requiredAsterisk: {
    color: "#df1d31",
    marginLeft: 4,
    fontSize: 14,
    fontWeight: "600",
  },
  infoIcon: {
    padding: 2,
  },
  inputWrapper: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
  },
  textInput: {
    flex: 1,
    paddingVertical: 0,
  },
});
