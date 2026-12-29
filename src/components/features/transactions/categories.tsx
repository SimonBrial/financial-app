import { FlatList, View } from "react-native";
import CategoryCard from "@/components/features/transactions/category-card";
import useTheme from "@/hooks/useTheme";
import { useCategoriesStore } from "@/stores/useCategoriesStore";
import { TAB_BAR_BOTTOM_SPACER } from "@/components/layout/global-container";

export default function Categories() {
  const { sizes, globalStyles } = useTheme();
  const { categories } = useCategoriesStore();

  return (
    <View
      style={{
        flex: 1,
        justifyContent: "flex-start",
        alignItems: "flex-start",
        backgroundColor: "transparent",
        gap: 8,
        paddingTop: sizes.lg,
      }}
    >
      <FlatList
        data={categories} // FlatList usa 'data' en lugar de 'sections'
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <CategoryCard
            color={item.color}
            icon={item.icon}
            library={item.library}
            share={item.share}
            title={item.title}
            createdAt={item.createdAt}
            id={item.id}
            // 'key' no es necesario aquí porque ya está el keyExtractor
          />
        )}
        ItemSeparatorComponent={() => <View style={{ height: sizes.sm }} />}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingBottom: TAB_BAR_BOTTOM_SPACER,
        }}
      />
    </View>
  );
}
