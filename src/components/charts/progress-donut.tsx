import { useId } from "react";
import { View } from "react-native";
import {
  Svg,
  Defs,
  RadialGradient,
  Stop,
  Circle,
  Text as SVGText,
} from "react-native-svg";
import useTheme from "../../hooks/useTheme";
import { CircularProgressProps } from "../../types/interface";

export default function CircularProgress(props: CircularProgressProps) {
  const { theme, isDark } = useTheme();
  const rawId = useId();
  const gradientId = `progress-glow-${rawId.replace(/[^a-zA-Z0-9]/g, "")}`;

  const color = props.color ?? theme.t100;
  const bgColor = props.bgColor ?? (isDark ? theme.t20 : theme.t40);
  const { size, strokeWidth, text, showGlow = true } = props;

  // Espacio extra alrededor del anillo para que el halo radial no se corte
  const glowPadding = showGlow ? Math.round(size * 0.14) : 0;
  const canvasSize = size + glowPadding * 2;
  const center = canvasSize / 2;

  const radius = (size - strokeWidth) / 2;
  const circum = radius * 2 * Math.PI;
  const clampedPercent = Math.max(0, Math.min(100, props.progressPercent));
  const strokeDashoffset = circum * (1 - clampedPercent / 100);
  const progressStrokeWidth = Math.max(strokeWidth - 4, 4);

  // Posición relativa del anillo dentro del radio total del canvas (0..1)
  const ringRatio = radius / center;
  const innerFadeOffset = Math.max(0, ringRatio - 0.24);
  const outerMidOffset = Math.min(0.95, ringRatio + 0.14);

  // Mayor opacidad en modo claro para compensar el contraste sobre blanco
  const peakOpacity = isDark ? 0.34 : 0.44;
  const midOpacity = isDark ? 0.16 : 0.22;

  const fontSize = props.textSize ?? Math.max(10, Math.round(size * 0.18));

  return (
    <View style={{ width: canvasSize, height: canvasSize, alignItems: "center", justifyContent: "center" }}>
      <Svg
        width={canvasSize}
        height={canvasSize}
        viewBox={`0 0 ${canvasSize} ${canvasSize}`}
      >
        {showGlow && (
          <Defs>
            <RadialGradient
              id={gradientId}
              cx="50%"
              cy="50%"
              r="50%"
              fx="50%"
              fy="50%"
            >
              <Stop offset="0%" stopColor={color} stopOpacity={0} />
              <Stop
                offset={`${Math.round(innerFadeOffset * 100)}%`}
                stopColor={color}
                stopOpacity={0}
              />
              <Stop
                offset={`${Math.round(ringRatio * 100)}%`}
                stopColor={color}
                stopOpacity={peakOpacity}
              />
              <Stop
                offset={`${Math.round(outerMidOffset * 100)}%`}
                stopColor={color}
                stopOpacity={midOpacity}
              />
              <Stop offset="100%" stopColor={color} stopOpacity={0} />
            </RadialGradient>
          </Defs>
        )}

        {/* Halo radial alrededor de la barra de progreso */}
        {showGlow && (
          <Circle
            cx={center}
            cy={center}
            r={center}
            fill={`url(#${gradientId})`}
          />
        )}

        {/* Track de fondo */}
        <Circle
          stroke={bgColor}
          fill="none"
          cx={center}
          cy={center}
          r={radius}
          strokeWidth={strokeWidth}
        />

        {/* Barra de progreso */}
        <Circle
          stroke={color}
          fill="none"
          cx={center}
          cy={center}
          r={radius}
          strokeDasharray={`${circum} ${circum}`}
          strokeDashoffset={strokeDashoffset}
          strokeLinecap="round"
          transform={`rotate(-90, ${center}, ${center})`}
          strokeWidth={progressStrokeWidth}
        />

        {/* Texto porcentual centrado */}
        {text ? (
          <SVGText
            fontSize={fontSize}
            fontWeight="600"
            x={center}
            y={center + fontSize * 0.35}
            textAnchor="middle"
            fill={isDark ? "#FFFFFF" : "#0F172B"}
          >
            {text}
          </SVGText>
        ) : null}
      </Svg>
    </View>
  );
}
