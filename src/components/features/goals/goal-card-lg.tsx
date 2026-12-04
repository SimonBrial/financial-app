import { View } from "react-native";
import useTheme from "../../../hooks/useTheme";
import Typography from "../../ui/typography";
import Badge from "../../ui/badge";
//import Button from "../../ui/button-own";
import { Button } from "../../ui/button";
import {
  RadialGradient,
  Canvas,
  Blur,
  Rect,
  vec,
} from "@shopify/react-native-skia";
import { Icon } from "../../unused/shadcn-primitives/icon";
import CircularProgress from "../../charts/progress-donut";
import { GoalLgProps } from "../../../types/interface";
import { Text } from "../../ui/text";
import { FileSearchCorner, Medal, Plus, Info } from "lucide-react-native";

export default function GoalCardLg({ title, status }: GoalLgProps) {
  const { sizes, globalStyles, complete, inProgress, isDark } =
    useTheme();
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
              <Badge text="Category" color="gray" type="filled" size="sm" />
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
              className="border border-completed flex-row justify-center items-center gap-2 rounded-lg"
            >
              <Icon className="text-completed" as={FileSearchCorner} />
              <Text className="text-completed">Details</Text>
            </Button>
          </View>
          <View className="w-[100px] h-[100px] bg-completed/20 items-center justify-center rounded-full border border-[#17C964]">
            <Canvas
              style={{
                flex: 1,
                width: 100,
                height: 100,
                position: "absolute",
                opacity: 0.2,
                borderRadius: 1000,
                zIndex: 10,
              }}
              id="sdlajksdasdhahj"
            >
              <Rect x={0} y={0} width={100} height={100}>
                <RadialGradient
                  c={vec(50, 50)}
                  r={50}
                  colors={[
                    complete.c100,
                    complete.c80,
                    complete.c60,
                    complete.c40,
                    complete.c20,
                  ]}
                />
              </Rect>
            </Canvas>
            <View className="p-3 bg-completed rounded-full">
              <Icon as={Medal} color="white" size={50} />
            </View>
          </View>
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
              <Badge text="Category" color="gray" type="filled" size="sm" />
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
          <View
            style={{
              //backgroundColor: "red",
              width: 120,
              height: 120,
              borderRadius: 1000,
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <CircularProgress
              size={120}
              strokeWidth={10}
              text={`20%`}
              progressPercent={20}
              color={"rgba(109, 13, 211, 1)"}
              bgColor={"rgba(109, 13, 211, 0.2)"}
            />
            <Canvas
              style={{
                flex: 1,
                width: 150,
                height: 150,
                position: "absolute",
                opacity: 0.1,
                borderRadius: 1000,
              }}
              id="sdlajksdasdhasdhjhj"
            >
              <Rect x={0} y={0} width={150} height={150}>
                <RadialGradient
                  c={vec(75, 75)}
                  r={75}
                  colors={[
                    "transparent",
                    "transparent",
                    "transparent",
                    "transparent",
                    "transparent",
                  "rgba(109, 13, 211, 0.6)",
                    "rgba(109, 13, 211, 0.8)",
                    "rgba(109, 13, 211, 1)",
                    "transparent",
                  ]}
                />
              </Rect>
              <Blur blur={20} />
            </Canvas>
            {/* <CircularProgress
            size={120} // Tamaño dinámico opcional
            strokeWidth={10}
            text={`20%`}
            progressPercent={20}
          /> */}
          </View>
        </View>
        <View className="flex-row gap-2.5 pt-6">
          <Button
            //text="Add"
            size="lg"
            variant="outline"
            className="w-1/2 rounded-xl border border-[#6D0DD3] bg-[#6D0DD3]/20"
          >
            <Icon as={Plus} className="text-[#6D0DD3] size-5" />
            <Text className="text-[#6D0DD3] text-md ">Add</Text>
          </Button>
          <Button
            size="lg"
            variant="outline"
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
            <Badge text="Category" color="gray" type="filled" size="sm" />
            <Badge
              text="In Progress"
              color={inProgress.p100}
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
        <View
          style={{
            //backgroundColor: "red",
            width: 120,
            height: 120,
            borderRadius: 1000,
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <CircularProgress
            size={120}
            strokeWidth={10}
            text={`20%`}
            progressPercent={20}
            color={inProgress.p100}
            bgColor={inProgress.p20}
          />
          <Canvas
            style={{
              flex: 1,
              width: 150,
              height: 150,
              position: "absolute",
              opacity: 0.1,
              borderRadius: 1000,
            }}
            id="sdlajksdasdhasdhjhj"
          >
            <Rect x={0} y={0} width={150} height={150}>
              <RadialGradient
                c={vec(75, 75)}
                r={75}
                colors={[
                  "transparent",
                  "transparent",
                  "transparent",
                  "transparent",
                  "transparent",
                  inProgress.p40,
                  inProgress.p60,
                  inProgress.p80,
                  inProgress.p60,
                  inProgress.p40,
                  inProgress.p20,
                  "transparent",
                ]}
              />
            </Rect>
            <Blur blur={20} />
          </Canvas>
          {/* <CircularProgress
            size={120} // Tamaño dinámico opcional
            strokeWidth={10}
            text={`20%`}
            progressPercent={20}
          /> */}
        </View>
      </View>
      <View className="flex-row gap-2.5 pt-6">
        <Button
          //text="Add"
          size="lg"
          variant="outline"
          className="w-1/2 rounded-xl border border-inProgress bg-inProgress/20"
        >
          <Icon as={Plus} className="text-inProgress size-5" />
          <Text className="text-inProgress text-md ">Add</Text>
        </Button>
        <Button
          size="lg"
          variant="outline"
          className="w-1/2 rounded-xl border border-inProgress"
        >
          <Icon as={Info} className="text-inProgress size-5" />
          <Text className="text-inProgress text-md">Details</Text>
        </Button>
      </View>
    </View>
  );
}
