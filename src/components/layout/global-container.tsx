import {
  StatusBar,
  View,
  StyleSheet,
  LayoutChangeEvent,
  NativeSyntheticEvent,
  NativeScrollEvent,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  interpolate,
  Extrapolation,
  SharedValue,
} from "react-native-reanimated";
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

const FADE_HEIGHT = 24;

/** Espacio inferior estándar para dejar ~15px libres por encima de la barra flotante */
export const TAB_BAR_BOTTOM_SPACER = 45;

export function useHeaderScroll() {
  const scrollY = useSharedValue(0);

  const onScroll = useCallback(
    (event: NativeSyntheticEvent<NativeScrollEvent>) => {
      scrollY.value = event.nativeEvent.contentOffset.y;
    },
    [scrollY],
  );

  return { scrollY, onScroll };
}

interface GlobalContainerProps {
  children: React.ReactNode;
  /** Elemento header (e.g. TitleCustom) que se renderiza flotante con efecto fade */
  header?: React.ReactNode;
  /** SharedValue del scroll vertical para mostrar el degradado dinámicamente al hacer scroll */
  scrollY?: SharedValue<number>;
}

/**
 * GlobalContainer
 *
 * Contenedor raíz de cada pantalla. Cuando se pasa un `header`, este se renderiza
 * fijo en la parte superior con un degradado de desvanecimiento en flujo normal debajo
 * cuya opacidad aparece suavemente al hacer scroll (`scrollY > 0`).
 */
export default function GlobalContainer({
  children,
  header,
  scrollY,
}: GlobalContainerProps) {
  const { isDark } = useTheme();
  const insets = useSafeAreaInsets();
  const [headerHeight, setHeaderHeight] = useState(0);

  const bgColor = isDark ? "#09090b" : "#E5E8EF";

  // Degradado continuo en flujo normal: sólido arriba -> transparente abajo
  const fadeColors: [string, string, ...string[]] = isDark
    ? [
        "rgba(9, 9, 11, 1)",
        "rgba(9, 9, 11, 0.72)",
        "rgba(9, 9, 11, 0.28)",
        "rgba(9, 9, 11, 0)",
      ]
    : [
        "rgba(229, 232, 239, 1)",
        "rgba(229, 232, 239, 0.72)",
        "rgba(229, 232, 239, 0.28)",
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

  const fadeAnimatedStyle = useAnimatedStyle(() => {
    const y = scrollY ? scrollY.value : 0;
    return {
      opacity: interpolate(y, [0, 20], [0, 1], Extrapolation.CLAMP),
    };
  }, [scrollY]);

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
            {/* Espaciador exacto del alto del bloque sólido del header */}
            <View
              style={{
                height: headerHeight,
                backgroundColor: "transparent",
              }}
            />

            {/* Contenido scrolleable */}
            {children}

            {/* Header flotante con bloque sólido y degradado en flujo normal debajo */}
            <View style={styles.headerOverlay} pointerEvents="box-none">
              <View
                onLayout={onHeaderLayout}
                style={[styles.headerContent, { backgroundColor: bgColor }]}
                pointerEvents="auto"
              >
                {header}
              </View>

              {/* Gradiente de desvanecimiento suave que aparece al scrollear */}
              <Animated.View
                style={[styles.fadeContainer, fadeAnimatedStyle]}
                pointerEvents="none"
              >
                <LinearGradient
                  colors={fadeColors}
                  locations={[0, 0.35, 0.72, 1]}
                  style={styles.fadeGradient}
                  pointerEvents="none"
                />
              </Animated.View>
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
  },
  headerContent: {
    paddingHorizontal: 20,
    paddingTop: 8,
    paddingBottom: 6,
  },
  fadeContainer: {
    height: FADE_HEIGHT,
    width: "100%",
  },
  fadeGradient: {
    flex: 1,
  },
});
