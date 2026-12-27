/**
 * (tabs)/_layout.tsx
 *
 * Layout principal de la sección de tabs.
 * Define las pestañas de navegación inferior (Home, Goals, Transactions, etc.)
 * usando el componente Tabs de expo-router.
 *
 * Nota: Anteriormente se usaba un Drawer de @react-navigation para las
 * notificaciones. Ahora las notificaciones se manejan como pantalla modal
 * desde el root layout. Si en el futuro se desea volver al drawer,
 * se puede usar `Drawer` de `expo-router/drawer`.
 */
import { Tabs } from "expo-router";
import { Home, Trophy, RefreshCw, User } from "lucide-react-native";
import CustomTabBar from "@/components/layout/custom-tab-bar";
import useTheme from "@/hooks/useTheme";

export default function TabLayout() {
  const { globalStyles } = useTheme();

  return (
    /**
     * Tabs: Componente de expo-router que genera navegación por pestañas.
     * tabBar: Renderiza nuestro CustomTabBar personalizado en lugar del default.
     */
    <Tabs
      screenOptions={{
        freezeOnBlur: true,
        sceneStyle: { backgroundColor: globalStyles.background },
      }}
      tabBar={(props: any) => <CustomTabBar {...props} />}
    >
      {/* Pantalla principal — Dashboard del usuario */}
      <Tabs.Screen
        name="home"
        options={{
          title: "Home",
          tabBarIcon: ({ color }) => (
            <Home size={28} color={typeof color === "string" ? color : undefined} />
          ),
          headerShown: false,
        }}
      />

      {/* Pantalla de metas financieras */}
      <Tabs.Screen
        name="goals"
        options={{
          title: "Goals",
          tabBarIcon: ({ color }) => (
            <Trophy size={28} color={typeof color === "string" ? color : undefined} />
          ),
          headerShown: false,
        }}
      />

      {/* Pantalla de transacciones — contiene sub-tabs (Insight, Records, Categories) */}
      <Tabs.Screen
        name="transactions"
        options={{
          title: "Transactions",
          tabBarIcon: ({ color }) => (
            <RefreshCw size={28} color={typeof color === "string" ? color : undefined} />
          ),
          headerShown: false,
        }}
      />

      {/* Pantalla de configuración del usuario */}
      <Tabs.Screen
        name="settings"
        options={{
          title: "Profile",
          tabBarIcon: ({ color }) => (
            <User size={28} color={typeof color === "string" ? color : undefined} />
          ),
          headerShown: false,
        }}
      />
    </Tabs>
  );
}
