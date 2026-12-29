import GlobalContainer, {
  TAB_BAR_BOTTOM_SPACER,
  useHeaderScroll,
} from "@/components/layout/global-container";
import CarouselCardBank from "@/components/features/home/carousel-card-bank";
import DolarPriceContainer from "@/components/features/home/dolar-price-container";
import TitleCustom from "@/components/layout/title-custom";
import GoalsContainer from "@/components/features/home/goals-container";
import BarsChartContainer from "../../components/charts/bars-chart-container";
import { ScrollView, View } from "react-native";
import { House } from "lucide-react-native";

export default function Home() {
  const { scrollY, onScroll } = useHeaderScroll();

  return (
    <GlobalContainer
      scrollY={scrollY}
      header={
        <TitleCustom
          title="Hi Simon!!!"
          withNotificationIcon
          as={House}
          showIconBalance
        />
      }
    >
      <ScrollView
        className="flex-1"
        showsVerticalScrollIndicator={false}
        onScroll={onScroll}
        scrollEventThrottle={16}
        contentContainerStyle={{
          paddingTop: 12,
          paddingBottom: TAB_BAR_BOTTOM_SPACER,
        }}
      >
        <CarouselCardBank />
        <View className="flex-col gap-5 pt-2">
          <BarsChartContainer />
          {/* <ConcentricProgressRings /> */}
          <DolarPriceContainer />
          <GoalsContainer />
        </View>
      </ScrollView>
    </GlobalContainer>
  );
}

// TODO: https://dolarapi.com/docs/venezuela/operations/get-dolares.html
