import React, { useMemo } from "react";
import { View } from "react-native";
import Svg, {
  LinearGradient,
  Text as SvgText,
  Defs,
  Stop,
  Rect,
} from "react-native-svg";
import { capitalizeFirstLetter } from "@/utils/capitalizeFirstLetter";
import { CustomBadgeProps } from "@/types/interface";
import { BasesSize } from "@/types/type";
import useTheme from "@/hooks/useTheme";
import { getVenezuelanBank } from "@/constants/venezuelanBanks";

// Bancos o plataformas internacionales fuera del catálogo SUDEBAN
const INTERNATIONAL_BANK_COLORS: Record<string, string[]> = {
  payoneer: [
    "#FF4D00",
    "#FF00A8",
    "#9747FF",
    "#0075FF",
    "#00C2FF",
    "#00FF47",
    "#FFD600",
  ],
  paypal: ["#27346A", "#2790C3"],
};

const strokeWidth = 1;

export default function CustomBadge({
  bankName,
  size = "sm",
  width,
  height,
}: CustomBadgeProps) {
  const { sizes } = useTheme();

  const venezuelanBank = useMemo(() => getVenezuelanBank(bankName), [bankName]);
  const displayLabel = venezuelanBank
    ? venezuelanBank.shortName
    : capitalizeFirstLetter(bankName);

  const { finalWidth, finalHeight, finalFontSize } = useMemo(() => {
    const sizeConfig: Record<
      BasesSize,
      {
        height: number;
        width: number;
        fontSize: number;
        paddingHorizonta: number;
      }
    > = {
      sm: { height: 18, width: 54, fontSize: 10, paddingHorizonta: 2 },
      md: {
        height: 20,
        width: 60,
        fontSize: sizes.sm || 12,
        paddingHorizonta: sizes.xs,
      },
      lg: {
        height: 22,
        width: 66,
        fontSize: sizes.md || 16,
        paddingHorizonta: sizes.md,
      },
    };

    const currentConfig = sizeConfig[size as BasesSize] || sizeConfig.sm;

    const computedHeight = height ?? currentConfig.height;

    // Adjust font size proportionally if height is overridden
    const computedFontSize = height
      ? computedHeight * (currentConfig.fontSize / currentConfig.height)
      : currentConfig.fontSize;

    const autoWidth = Math.max(
      currentConfig.width,
      Math.ceil(displayLabel.length * computedFontSize * 0.68 + 16),
    );
    const computedWidth = width ?? autoWidth;

    return {
      finalWidth: computedWidth,
      finalHeight: computedHeight,
      finalFontSize: computedFontSize,
    };
  }, [size, sizes, width, height, displayLabel]);

  // Prioriza el catálogo oficial venezolano, luego plataformas internacionales, luego gris por defecto
  const colors =
    venezuelanBank?.colors.gradient ||
    INTERNATIONAL_BANK_COLORS[bankName.toLowerCase()] || ["#888", "#444"];
  const gradientId = `grad-${bankName.toLowerCase().replace(/[^a-z0-9]/g, "-")}`;

  return (
    <View
      style={{
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <Svg
        height={finalHeight}
        width={finalWidth}
        viewBox={`0 0 ${finalWidth} ${finalHeight}`}
      >
        <Defs>
          <LinearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="0%">
            {colors.map((color, index) => (
              <Stop
                key={index}
                offset={`${(index * 100) / (colors.length - 1)}%`}
                stopColor={color}
              />
            ))}
          </LinearGradient>
        </Defs>

        {/* Borde de la Badge */}
        <Rect
          x={strokeWidth / 2}
          y={strokeWidth / 2}
          width={finalWidth - strokeWidth}
          height={finalHeight - strokeWidth}
          rx={finalHeight / 2}
          stroke={`url(#${gradientId})`}
          strokeWidth={strokeWidth}
          fill="transparent"
        />

        {/* Texto con degradado */}
        <SvgText
          fill={`url(#${gradientId})`}
          fontSize={finalFontSize}
          fontWeight="bold"
          x="50%"
          y="58%" // Ajuste manual para centrado visual
          textAnchor="middle"
          alignmentBaseline="middle"
        >
          {displayLabel}
        </SvgText>
      </Svg>
    </View>
  );
}
