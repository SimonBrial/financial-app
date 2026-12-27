import { StatusBar, View, StyleSheet, LayoutChangeEvent } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import {
  useSafeAreaInsets,
  SafeAreaView,
} from "react-native-safe-area-context";
import { cssInterop } from "nativewind";
import useTheme from "@/hooks/useTheme";
import { useState, useCallback } from "react";

cssInterop(SafeAreaView, {
  className: "style",
});

interface GlobalContainerProps {
  children: React.ReactNode;
  /** Elemento header (e.g. TitleCustom) que se renderiza flotante con efecto fade */
  header?: React.ReactNode;
}

/**
 * GlobalContainer
 *
 * Contenedor raíz de cada pantalla. Cuando se pasa un `header`, este se renderiza
 * flotante en la parte superior con un degradado de desvanecimiento (efecto niebla) debajo.
 * El contenido scrolleable que pasa por debajo se desvanece suavemente antes de llegar al título.
 */
export default function GlobalContainer({
  children,
  header,
}: GlobalContainerProps) {
  const { isDark } = useTheme();
  const insets = useSafeAreaInsets();
  const [headerHeight, setHeaderHeight] = useState(0);

  const bgColor = isDark ? "#09090b" : "#E5E8EF";

  // Degradado de desvanecimiento con curva suave: sólido arriba -> transparente abajo
  const fadeColors: [string, string, ...string[]] = isDark
    ? [
        "rgba(9, 9, 11, 1)",
        "rgba(9, 9, 11, 0.88)",
        "rgba(9, 9, 11, 0.55)",
        "rgba(9, 9, 11, 0.2)",
        "rgba(9, 9, 11, 0)",
      ]
    : [
        "rgba(229, 232, 239, 1)",
        "rgba(229, 232, 239, 0.88)",
        "rgba(229, 232, 239, 0.55)",
        "rgba(229, 232, 239, 0.2)",
        "rgba(229, 232, 239, 0)",
      ];

  const onHeaderLayout = useCallback(
    (event: LayoutChangeEvent) => {
      const { height } = event.nativeEvent.layout;
      if (height > 0 && height !== headerHeight) {
        setHeaderHeight(height);
      }
    },
    [headerHeight],
  );

  return (
    <SafeAreaView
      edges={["top", "left", "right"]}
      className={`flex-1 ${isDark ? "bg-zinc-950" : "bg-bgAppLight"}`}
    >
      <View
        className={`flex-1 items-stretch justify-start px-5 `}
        style={{
          paddingBottom: insets.bottom + 48,
        }}
      >
        {header ? (
          <>
            {/* Espaciador exacto del alto del header para que el scroll pase bajo el degradado sin cortes bruscos */}
            <View
              style={{
                height: headerHeight,
                backgroundColor: "transparent",
              }}
            />

            {/* Contenido scrolleable */}
            {children}

            {/* Header flotante con fondo sólido y degradado suave debajo */}
            <View
              onLayout={onHeaderLayout}
              style={[
                styles.headerOverlay,
                { backgroundColor: bgColor },
              ]}
              pointerEvents="box-none"
            >
              {/* El contenido real del header */}
              <View pointerEvents="auto">
                {header}
              </View>

              {/* Gradiente de desvanecimiento suave (efecto niebla) debajo del header */}
              <LinearGradient
                colors={fadeColors}
                locations={[0, 0.25, 0.55, 0.8, 1]}
                style={styles.fadeGradient}
                pointerEvents="none"
              />
            </View>
          </>
        ) : (
          /* Modo legacy: sin header flotante */
          children
        )}
      </View>
      <StatusBar
        barStyle={isDark ? "light-content" : "dark-content"}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  headerOverlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    zIndex: 10,
    paddingHorizontal: 20,
    paddingTop: 8,
  },
  fadeGradient: {
    height: 28,
    position: "absolute",
    bottom: -28,
    left: 0,
    right: 0,
  },
});
