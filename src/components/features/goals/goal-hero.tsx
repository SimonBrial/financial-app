import { View } from "react-native";
import useTheme from "../../../hooks/useTheme";
import Badge from "@/components/ui/badge";
import { Text } from "@/components/ui/text";
import GoalMedalGlow from "./goal-medal-glow";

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
        <GoalMedalGlow
          color={theme.t100}
          size={136}
          iconSize={50}
          innerPadding={16}
        />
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
