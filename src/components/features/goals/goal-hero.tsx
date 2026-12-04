import { View } from "react-native";
import useTheme from "../../../hooks/useTheme";
import { Canvas, RadialGradient, Rect, vec } from "@shopify/react-native-skia";
import { Icon } from "@/components/unused/shadcn-primitives/icon";
import { Medal } from "lucide-react-native";
import Badge from "@/components/ui/badge";
import { Text } from "@/components/ui/text";

export default function GoalHero() {
  const { inProgress, complete, theme, isDark } = useTheme();
  {
    /*const [accordionValue, setAccordionValue] = useState<string | undefined>(
    undefined,
  )
*/
  }
  //const isExpanded = accordionValue === "recently-completed";

  return (
    <View
      className={`w-full justify-start rounded-[20] p-5 ${isDark ? "border border-zinc-700 bg-bgContainerDark" : "border border-white bg-slate-50"} `}
    >
      <View
        className={`w-full flex-row items-center justify-evenly gap-5 relative pb-1`}
      >
        <View className="h-[120px] w-[120px] bg-theme/20 items-center justify-center rounded-full border border-[">
          <Canvas
            style={{
              flex: 1,
              width: 150,
              height: 150,
              position: "absolute",
              opacity: 0.2,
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
                  "transparent",
                  theme.t100,
                  theme.t80,
                  theme.t60,
                  theme.t40,
                  theme.t20,
                  "transparent",
                ]}
              />
            </Rect>
          </Canvas>
          <View className="bg-theme p-4 rounded-full">
            <Icon as={Medal} size={50} className="text-white" />
          </View>
        </View>
        <View className="w-1/2 flex-col gap-3 items-center justify-center">
          <Text
            className={`text-xl font-bold w-full text-center ${isDark ? "text-white" : "text-slate-900"}`}
          >
            Total Goals
          </Text>

          <View className="w-full flex-row items-center justify-between">
            <Text
              className={`text-sm ${isDark ? "text-white" : "text-slate-900"}`}
            >
              Total
            </Text>
            <Badge text="10" size="md" />
          </View>
          <View className="w-full flex-row items-center justify-between">
            <Text
              className={`text-sm ${isDark ? "text-white" : "text-slate-900"}`}
            >
              Completed
            </Text>
            <Badge text="10" size="md" color={complete.c100} />
          </View>
          <View className="w-full flex-row items-center justify-between">
            <Text
              className={`text-sm ${isDark ? "text-white" : "text-slate-900"}`}
            >
              In progress
            </Text>
            <Badge text="10" size="md" color={inProgress.p100} />
          </View>
        </View>
      </View>

      {/* Colapsable */}
      {/* 

      <Accordion
        className="w-full"
        type="single"
        collapsible
        value={accordionValue}
        onValueChange={setAccordionValue}
      >
        <AccordionItem value="recently-completed" className="border-b-0">
          <AccordionTrigger className="px-0 py-4">
            <View className="w-full flex-row items-center justify-between">
              <Text
                className={`font-semibold ${isDark ? "text-white" : "text-slate-900"}`}
              >
                Recently Completed
              </Text>
              <Icon as={isExpanded ? ChevronUp : ChevronDown} />
            </View>
          </AccordionTrigger>
          <AccordionContent className="px-0 pb-0">
            <View className="w-full flex-col gap-2 pt-2">
              <View className="w-full flex-row items-center justify-between">
                <Text className={`${isDark ? "text-white" : "text-slate-900"}`}>
                  Toggle Content
                </Text>
                <Badge
                  text="Complete"
                  size="md"
                  color={complete.c100}
                  iconLeft={"check-circle"}
                />
              </View>
              <View className="w-full flex-row items-center justify-between">
                <Text className={`${isDark ? "text-white" : "text-slate-900"}`}>
                  Toggle Content
                </Text>
                <Badge
                  text="Complete"
                  size="md"
                  color={complete.c100}
                  iconLeft={"check-circle"}
                />
              </View>
              <View className="w-full flex-row items-center justify-between">
                <Text className={`${isDark ? "text-white" : "text-slate-900"}`}>
                  Toggle Content
                </Text>
                <Badge
                  text="Complete"
                  size="md"
                  color={complete.c100}
                  iconLeft={"check-circle"}
                />
              </View>
              <View className="w-full flex-row items-center justify-between">
                <Text className={`${isDark ? "text-white" : "text-slate-900"}`}>
                  Toggle Content
                </Text>
                <Badge
                  text="Complete"
                  size="md"
                  color={complete.c100}
                  iconLeft={"check-circle"}
                />
              </View>
            </View>
          </AccordionContent>
        </AccordionItem>
      </Accordion>*/}
    </View>
  );
}
