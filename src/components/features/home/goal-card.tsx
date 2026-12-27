import useTheme from "@/hooks/useTheme";
import CircularProgress from "@/components/charts/progress-donut";
import { View } from "react-native";
import { GoalCardProps } from "@/types/interface";
import { Text } from "@/components/ui/text";
import Badge from "@/components/ui/badge";

export default function GoalCard({
  currentAmount,
  goalAmount,
  description,
  progress,
  status,
  title,
  size,
}: GoalCardProps) {
  const { theme, isDark } = useTheme();

  // Función para formatear números al estilo europeo/latino (puntos para miles, coma para decimal)
  const formatNumber = (num: number) => {
    return num.toLocaleString("de-DE", {
      minimumFractionDigits: 1,
      maximumFractionDigits: 1,
    });
  };

  return (
    <View
      className={`
        w-[48%] flex-row items-center justify-center rounded-full p-2 gap-3 
        ${isDark ? "bg-bgContainerDark border border-zinc-800" : "bg-white border border-white"}
        ${size === "sm" ? "self-start" : "self-stretch"}
      `}
    >
      <View className="justify-center items-center">
        <CircularProgress
          size={size === "sm" ? 50 : 66}
          strokeWidth={8}
          text={`${progress.toFixed(0)}%`}
          progressPercent={progress}
          showGlow
        />
      </View>
      <View className="flex-col flex-1 gap-1">
        <Text
          className={`font-bold ${size ? "text-xs" : "text-xl"} ${isDark ? "text-white" : "text-slate-900"} `}
        >
          {title}
        </Text>
        {status ? (
          <Badge
            text="Complete"
            type="gradient"
            color={"#00BC7D"}
            iconLeft={"check-circle"}
            size="sm"
          />
        ) : (
          <Text
            className={`${size ? "text-xs" : "text-base"} ${isDark ? "text-gray-400" : "text-slate-600"}  opacity-70 `}
          >
            {formatNumber(currentAmount)}/{goalAmount}
          </Text>
        )}
      </View>
    </View>
  );
}
