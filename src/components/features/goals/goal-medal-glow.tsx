import { useId } from "react";
import { View } from "react-native";
import { Svg, Defs, RadialGradient, Stop, Circle } from "react-native-svg";
import { Medal } from "lucide-react-native";
import { Icon } from "@/components/ui/icon";
import useTheme from "@/hooks/useTheme";

interface GoalMedalGlowProps {
  color: string;
  size?: number;
  iconSize?: number;
  innerPadding?: number;
}

export default function GoalMedalGlow({
  color,
  size = 140,
  iconSize = 50,
  innerPadding = 16,
}: GoalMedalGlowProps) {
  const { isDark } = useTheme();
  const rawId = useId();
  const gradientId = `medal-glow-${rawId.replace(/[^a-zA-Z0-9]/g, "")}`;
  const center = size / 2;
  const innerRadius = (iconSize + innerPadding * 2) / 2;
  const edgeRatio = Math.min(0.68, innerRadius / center);
  const midStop = Math.round((edgeRatio + (1 - edgeRatio) * 0.38) * 100);
  const outerStop = Math.round((edgeRatio + (1 - edgeRatio) * 0.72) * 100);
  const edgeStop = Math.round(edgeRatio * 100);

  return (
    <View
      style={{
        width: size,
        height: size,
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <Svg
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        style={{ position: "absolute" }}
      >
        <Defs>
          <RadialGradient
            id={gradientId}
            cx="50%"
            cy="50%"
            r="50%"
            fx="50%"
            fy="50%"
          >
            <Stop
              offset="0%"
              stopColor={color}
              stopOpacity={isDark ? 0.9 : 0.92}
            />
            <Stop
              offset={`${edgeStop}%`}
              stopColor={color}
              stopOpacity={isDark ? 0.8 : 0.85}
            />
            <Stop
              offset={`${midStop}%`}
              stopColor={color}
              stopOpacity={isDark ? 0.48 : 0.54}
            />
            <Stop
              offset={`${outerStop}%`}
              stopColor={color}
              stopOpacity={isDark ? 0.2 : 0.24}
            />
            <Stop offset="100%" stopColor={color} stopOpacity={0} />
          </RadialGradient>
        </Defs>
        <Circle
          cx={center}
          cy={center}
          r={center}
          fill={`url(#${gradientId})`}
        />
      </Svg>

      <View
        style={{
          backgroundColor: color,
          padding: innerPadding,
          borderRadius: 9999,
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Icon as={Medal} color="#FFFFFF" size={iconSize} />
      </View>
    </View>
  );
}
