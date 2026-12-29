import { View } from "react-native";
import useTheme from "../../../hooks/useTheme";
import Typography from "../../ui/typography";
import Badge from "../../ui/badge";
import { Button } from "../../ui/button";
import { Icon } from "@/components/ui/icon";
import CircularProgress from "../../charts/progress-donut";
import { GoalLgProps } from "../../../types/interface";
import { Text } from "../../ui/text";
import { FileSearchCorner, Plus, Info } from "lucide-react-native";
import GoalMedalGlow from "./goal-medal-glow";

export default function GoalCardLg({
  title,
  status,
  category = "General",
  progressPercent = 0,
  onAddPress,
  onDetailsPress,
}: GoalLgProps) {
  const { sizes, globalStyles, complete, isDark } = useTheme();
  if (status === "Completed") {
    return (
      <View
        className={`w-full rounded-[20] p-8 flex-col justify-between items-center ${isDark ? "border border-zinc-700 bg-bgContainerDark" : "border border-white bg-slate-50"}`}
      >
        <View className="flex-row justify-between items-center gap-5 w-full">
          <View className="w-1/2">
            <View
              className="flex-row gap-2 mb-3"
            //style={{ flexDirection: "row", gap: 10, marginBottom: 10 }}
            >
              <Badge text={category} color="gray" type="filled" size="sm" />
              <Badge
                text="Complete"
                color={complete.c100}
                iconLeft={"check-circle"}
                type="ghost"
                size="sm"
                textStyle={{ fontWeight: "bold" }}
              />
            </View>
            <Text
              className={`text-2xl font-bold my-0 pb-2 ${isDark ? "text-white" : "text-black"}`}
            >
              {title}
            </Text>
            <Button
              size="lg"
              variant="outline"
              onPress={onDetailsPress}
              className="border border-completed flex-row justify-center items-center gap-2 rounded-lg"
            >
              <Icon className="text-completed" as={FileSearchCorner} />
              <Text className="text-completed">Details</Text>
            </Button>
          </View>
          <GoalMedalGlow
            color={complete.c100}
            size={124}
            iconSize={48}
            innerPadding={14}
          />
        </View>
      </View>
    );
  }
  if (status === "New") {
    return (
      <View
        className={`w-full rounded-[20] p-8 flex-col justify-between items-center ${isDark ? "border border-zinc-700 bg-bgContainerDark" : "border border-white bg-slate-50"}`}
      >
        <View style={{ flexDirection: "row", gap: 20, width: "100%" }}>
          <View style={{ width: "50%" }}>
            <View style={{ flexDirection: "row", gap: 10, marginBottom: 10 }}>
              <Badge text={category} color="gray" type="filled" size="sm" />
              <Badge
                text="New"
                color={"#6D0DD3"}
                iconLeft={"lightbulb"}
                type="ghost"
                size="sm"
                textStyle={{ fontWeight: "bold" }}
              />
            </View>
            <Typography
              fontSize={sizes.xxl}
              bold
              customStyles={{ color: globalStyles.text }}
            >
              {title}
            </Typography>
          </View>
          <View className="justify-center items-center">
            <CircularProgress
              size={112}
              strokeWidth={10}
              text={`${progressPercent}%`}
              progressPercent={progressPercent}
              color={"#6D0DD3"}
              bgColor={"rgba(109, 13, 211, 0.2)"}
              showGlow
            />
          </View>
        </View>
        <View className="flex-row gap-2.5 pt-6">
          <Button
            //text="Add"
            size="lg"
            variant="outline"
            onPress={onAddPress}
            className="w-1/2 rounded-xl border border-[#6D0DD3] bg-[#6D0DD3]/20"
          >
            <Icon as={Plus} className="text-[#6D0DD3] size-5" />
            <Text className="text-[#6D0DD3] text-md ">Add</Text>
          </Button>
          <Button
            size="lg"
            variant="outline"
            onPress={onDetailsPress}
            className="w-1/2 rounded-xl border border-[#6D0DD3] "
          >
            <Icon as={Info} className="text-[#6D0DD3] size-5" />
            <Text className="text-[#6D0DD3] text-md">Details</Text>
          </Button>
        </View>
      </View>
    );
  }
  return (
    <View
      className={`flex-1 justify-start rounded-[20] p-8 ${isDark ? "border border-zinc-700 bg-bgContainerDark" : "border border-white bg-slate-50"} `}
    >
      <View style={{ flexDirection: "row", gap: 20, width: "100%" }}>
        <View style={{ width: "50%" }}>
          <View style={{ flexDirection: "row", gap: 10, marginBottom: 10 }}>
            <Badge text={category} color="gray" type="filled" size="sm" />
            <Badge
              text="In Progress"
              color={"#f59e0b"}
              iconLeft={"loader"}
              type="ghost"
              size="sm"
            />
          </View>
          <Text
            className={`text-2xl font-bold my-0 pb-2 ${isDark ? "text-white" : "text-black"}`}
          >
            {title}
          </Text>
        </View>
        <View className="justify-center items-center">
          <CircularProgress
            size={112}
            strokeWidth={10}
            text={`${progressPercent}%`}
            progressPercent={progressPercent}
            color={"#f59e0b"}
            bgColor={"rgba(245, 158, 11, 0.2)"}
            showGlow
          />
        </View>
      </View>
      <View className="flex-row gap-2.5 pt-6">
        <Button
          //text="Add"
          size="lg"
          variant="outline"
          onPress={onAddPress}
          className="w-1/2 rounded-xl border border-[#f59e0b] bg-[#f59e0b]/20"
        >
          <Icon as={Plus} className="text-[#f59e0b] size-5" />
          <Text className="text-[#f59e0b] text-md ">Add</Text>
        </Button>
        <Button
          size="lg"
          variant="outline"
          onPress={onDetailsPress}
          className="w-1/2 rounded-xl border border-[#f59e0b]"
        >
          <Icon as={Info} className="text-[#f59e0b] size-5" />
          <Text className="text-[#f59e0b] text-md">Details</Text>
        </Button>
      </View>
    </View>
  );
}
