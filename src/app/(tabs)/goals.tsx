import GlobalContainer, {
  TAB_BAR_BOTTOM_SPACER,
  useHeaderScroll,
} from "@/components/layout/global-container";
import TitleCustom from "@/components/layout/title-custom";
import GoalHero from "../../components/features/goals/goal-hero";
import { View, FlatList } from "react-native";
import { useMemo, useState } from "react";
import useTheme from "../../hooks/useTheme";
import GoalCardLg from "../../components/features/goals/goal-card-lg";
import { Trophy } from "lucide-react-native";
import { Button } from "@/components/ui/button";
import { Text } from "@/components/ui/text";
import { GoalStatus } from "@/types/type";

type GoalFilter = "All" | "Completed" | "In Progress"; //| "Deleted" | "Future";

interface GoalListItem {
  id: string;
  title: string;
  status: GoalStatus;
  category: string;
  progressPercent: number;
}

const GOALS_DATA: GoalListItem[] = [
  {
    id: "goal-1",
    title: "Save for vacation",
    status: "In Progress",
    category: "Travel",
    progressPercent: 65,
  },
  {
    id: "goal-2",
    title: "Buy a new car",
    status: "Completed",
    category: "Vehicle",
    progressPercent: 100,
  },
  {
    id: "goal-3",
    title: "Learn a new language",
    status: "New",
    category: "Education",
    progressPercent: 10,
  },
];

const FILTERS: GoalFilter[] = ["All", "Completed", "In Progress"];

export default function Goals() {
  const [activeFilter, setActiveFilter] = useState<GoalFilter>("All");
  const { isDark } = useTheme();
  const { scrollY, onScroll } = useHeaderScroll();

  const filteredGoals = useMemo(() => {
    if (activeFilter === "All") return GOALS_DATA;
    return GOALS_DATA.filter((goal) => goal.status === activeFilter);
  }, [activeFilter]);

  const listHeader = (
    <View style={{ marginBottom: 10 }}>
      <GoalHero />
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          gap: 10,
          width: "85%",
          marginTop: 20,
        }}
      >
        <TitleCustom
          title="Your Goals"
          withNotificationIcon={false}
          as={Trophy}
        />
      </View>
      <View className="w-full flex-row justify-around mt-3">
        {FILTERS.map((filter) => (
          <Button
            key={filter}
            variant={filter === activeFilter ? "default" : "outline"}
            onPress={() => setActiveFilter(filter)}
            className={`rounded-full w-[30%] 
              ${
                isDark
                  ? filter === activeFilter
                    ? "bg-theme"
                    : "border border-white bg-transparent"
                  : filter === activeFilter
                    ? " bg-theme"
                    : "bg-transparent border border-slate-500"
              } 
              `}
          >
            <Text
              className={`${isDark ? "text-white" : filter === activeFilter ? "text-white" : "text-slate-500"}`}
            >
              {filter}
            </Text>
          </Button>
        ))}
      </View>
    </View>
  );

  return (
    <GlobalContainer
      scrollY={scrollY}
      header={
        <TitleCustom
          title="Goals"
          withNotificationIcon
          as={Trophy}
          showIconBalance
        />
      }
    >
      <FlatList
        data={filteredGoals}
        keyExtractor={(item) => item.id}
        style={{ flex: 1 }}
        showsVerticalScrollIndicator={false}
        onScroll={onScroll}
        scrollEventThrottle={16}
        ListHeaderComponent={listHeader}
        contentContainerStyle={{
          paddingTop: 12,
          paddingBottom: TAB_BAR_BOTTOM_SPACER,
          gap: 20,
        }}
        renderItem={({ item }) => (
          <GoalCardLg
            title={item.title}
            status={item.status}
            category={item.category}
            progressPercent={item.progressPercent}
          />
        )}
      />
    </GlobalContainer>
  );
}
