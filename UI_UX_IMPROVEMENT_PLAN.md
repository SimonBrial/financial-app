# Plan de Ejecución: Mejoras de UI/UX y Corrección de Bugs

Este documento reúne paso a paso todas las correcciones prioritarias reportadas (transiciones de tema, teclado en Android/iOS y `paddingTop` en iOS) junto con los hallazgos verificados del escaneo de `unslop-anything`.

---

## Fase 1 — Bugs Críticos de UX (Prioridad Alta)

### 1.1 Flash blanco en transiciones de vistas (Modo Oscuro / Claro)
- **Problema:** Al navegar a una nueva pantalla (por ejemplo `/transaction/form` para crear una tarjeta de gasto) con el tema oscuro activo, se ve un destello blanco antes de que cargue el fondo oscuro.
- **Causa raíz detectada en el código:**
  1. En `src/app/_layout.tsx` (línea 116), `<GestureHandlerRootView style={{ flex: 1 }}>` no tiene `backgroundColor`, dejando expuesto el fondo nativo de la ventana durante la animación del `Stack`.
  2. No existe un `ThemeProvider` de `@react-navigation/native` envolviendo el `<Stack>`, ni se sincroniza el fondo de la ventana nativa (`expo-system-ui`), y `app.json` tiene `"userInterfaceStyle": "light"` fijo.
  3. Hay colores de fondo desincronizados: `src/context/theme-provider.tsx` usa `#000000ff` / `#FFFFFF`, mientras `src/components/layout/global-container.tsx` usa `#09090b` (`bg-zinc-950`) / `#E5E8EF` (`bg-bgAppLight`).
- **Solución global paso a paso:**
  - [x] **Unificar el color de fondo base** en `src/context/theme-provider.tsx`: usar `#09090b` para `darkPalette.globalStyles.background` y `#E5E8EF` para `lightPalette.globalStyles.background` (coincidiendo con `GlobalContainer`).
  - [x] **Pintar el contenedor raíz** en `src/app/_layout.tsx`: agregar `backgroundColor: globalStyles.background` a `<GestureHandlerRootView>`.
  - [x] **Sincronizar el tema de navegación** en `src/app/_layout.tsx` (`contentStyle`) y `src/app/(tabs)/_layout.tsx` (`sceneStyle`) + `src/app/transaction/form.tsx` usando `globalStyles.background` (sin instalar `@react-navigation/native` extra).
  - [x] **Sincronizar el fondo nativo de la ventana (Android/iOS):** instalar `expo-system-ui` (`npx expo install expo-system-ui`) y ejecutar `SystemUI.setBackgroundColorAsync(globalStyles.background)` dentro de un `useEffect` en `RootApp` cada vez que cambie `isDark`.
  - [x] **Configurar `Tabs` y `app.json`:** agregar `screenOptions={{ sceneStyle: { backgroundColor: globalStyles.background } }}` en `src/app/(tabs)/_layout.tsx` y cambiar `"userInterfaceStyle": "automatic"` + `"backgroundColor": "#09090b"` en `app.json`.

---

### 1.2 Teclado en Login y PIN desplaza la pantalla y se queda "colgado" arriba (Android)
- **Problema:** En `src/app/login.tsx` y `src/app/pin-screen.tsx`, al tocar un input se desplaza toda la pantalla y al cerrar el teclado queda colgada arriba tardando en regresar a su posición original en Android.
- **Causa raíz detectada en el código:**
  1. `app.json` tiene `"softwareKeyboardLayoutMode": "pan"`, lo que hace que Android desplace toda la ventana automáticamente (`adjustPan`).
  2. Al mismo tiempo, `src/app/login.tsx` (línea 32) y `src/app/pin-screen.tsx` (línea 93) usan `<KeyboardAvoidingView behavior={Platform.OS === "ios" ? "padding" : "padding"}>`. En Android con edge-to-edge (SDK 58), combinar `adjustPan` + `behavior="padding"` produce un doble desplazamiento y un bug donde `KeyboardAvoidingView` retiene padding residual al cerrar el teclado.
  3. **¿Pasa en iPhone?** En iOS no ocurre el bug de "quedarse colgado" porque iOS no usa `adjustPan`, pero sin un `ScrollView` con `keyboardShouldPersistTaps="handled"` el usuario no puede descartar el teclado tocando fuera ni desplazarse cómodamente en pantallas pequeñas (iPhone SE).
- **Solución paso a paso:**
  - [x] En `app.json`, cambiar `android.softwareKeyboardLayoutMode` de `"pan"` a `"resize"`.
  - [x] En `src/app/login.tsx` y `src/app/pin-screen.tsx`:
    - Cambiar `behavior={Platform.OS === "ios" ? "padding" : undefined}` en `KeyboardAvoidingView`.
    - Envolver el contenido en un `<ScrollView contentContainerStyle={{ flexGrow: 1, justifyContent: "center" }} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>` para que funcione de forma fluida en iOS y Android sin quedarse pegado.
    - *(Adicional)* Se aplicó el mismo ajuste preventivo (`behavior={Platform.OS === "ios" ? "padding" : undefined}`) en `src/app/transaction/form.tsx` (con `keyboardShouldPersistTaps="handled"`) y `src/app/transaction/description.tsx` para evitar el problema en el resto de la app.
    - *(Alternativa avanzada opcional)* Si buscas animación 100% sincronizada frame-a-frame con el teclado en Android e iOS, evaluar `react-native-keyboard-controller` (requiere Development Build si sale de Expo Go).

---

### 1.3 `paddingTop` excesivo en iPhone (especialmente en `Home`)
- **Problema:** En iOS se observa un espacio superior exagerado (notorio en la pantalla de `Home` antes de las tarjetas), mientras que en Android se ve normal.
- **Causa raíz detectada en el código (`src/components/layout/global-container.tsx`, líneas 63–94):**
  Existe un **triple cálculo de `insets.top`** que en iPhone con notch / Dynamic Island (`insets.top ≈ 59px`) se acumula:
  1. `<SafeAreaView edges={["top", "left", "right"]}>` ya agrega `~59px` arriba.
  2. El `<View>` hijo (línea 69) suma `paddingTop: insets.top - 10` (`+49px` extra en iOS).
  3. El `headerOverlay` (línea 90) suma `{ top: 15, paddingTop: Math.max(insets.top - 25, 0) }` (`+49px` extra en iOS, mientras en Android `insets.top - 25` daba `0`).
- **Solución paso a paso:**
  - [x] En `src/components/layout/global-container.tsx`:
    - Dejar que `<SafeAreaView edges={["top", "left", "right"]}>` sea el **único** encargado de aplicar el inset superior.
    - Quitar `paddingTop: insets.top - 10` del `<View>` contenedor interno.
    - En `headerOverlay`, anclar en `top: 0` con `paddingTop: 8` y degradado suave `LinearGradient` debajo.
    - Ajustar el espaciador del header a `height: headerHeight` para transición fluida del scroll.

---

## Fase 2 — Configuración de Identidad en `unslop-anything`

### 2.1 Crear `.unslop-anything/chart.md`
- **Problema:** El detector marca decisiones que podrían ser intencionales de tu marca (los gradientes morados de `BackgroundShapeLayout` y la fuente `Inter` en `logo.tsx` y `pin-screen.tsx`).
- **Solución paso a paso:**
  - [ ] Definir en `.unslop-anything/chart.md` las decisiones oficiales de `DESIGN.md`:
    - Si el gradiente morado (`#6d0dd3`) + azul (`#006DFF`) se mantiene como identidad de marca o si prefieres simplificarlo.
    - Si `Inter` es la tipografía oficial de la app.
    - Plataformas objetivo (Android / iOS) y flujos principales (`Home`, `Crear Transacción`, `Goals`, `Login/PIN`).

---

## Fase 3 — Accesibilidad y Manejo de Foco (`Noticeable`)

### 3.1 Etiquetas accesibles en `Avatar`
- **Archivo:** `src/components/ui/avatar.tsx` (línea 21)
- **Problema:** `<Image>` no tiene `accessibilityLabel` ni `alt`, y el punto de notificación (`styles.signal`) solo comunica información por color.
- **Solución paso a paso:**
  - [ ] Agregar prop opcional `accessibilityLabel?: string` a `AvatarProps` (default `"User avatar"`).
  - [ ] Pasar `accessibilityLabel` a `<Image>` y, cuando `hasNotification` sea `true`, incluirlo en el `accessibilityLabel` del contenedor (por ejemplo `"User avatar, unread notifications"`).

### 3.2 Campo de búsqueda en el mapa de detalle de transacción
- **Archivo:** `src/app/transaction/[id].tsx` (línea 688)
- **Problema:** `<TextInput placeholder="Search address or place..." />` carece de `accessibilityLabel` y no cuenta con manejo de teclado en el modal de mapa.
- **Solución paso a paso:**
  - [ ] Agregar `accessibilityLabel="Search address or place"` y `returnKeyType="search"` al `TextInput`.
  - [ ] Asegurar que los botones inferiores del mapa no queden tapados o desfasados cuando se abre el teclado.

### 3.3 Indicador de foco en el editor de descripción
- **Archivo:** `src/app/transaction/description.tsx` (línea 60)
- **Problema:** El CSS inyectado en el WebView tiene `.ProseMirror:focus { outline: none; }` sin reemplazo visual.
- **Solución paso a paso:**
  - [ ] Mantener una señal visual clara de foco en el contenedor del editor (por ejemplo cambiar el color del borde del contenedor cuando el editor tiene foco) o aplicar `:focus-visible` en el CSS.

---

## Fase 4 — Rendimiento y Listas (`Noticeable`)

### 4.1 Corregir `backgroundColor` inválido y virtualizar lista en `Insight`
- **Archivo:** `src/components/features/transactions/insight.tsx` (líneas 123–132)
- **Problema:** Tiene `backgroundColor: "none"` (valor CSS inválido en React Native) y usa `<ScrollView>` con `.map()`.
- **Solución paso a paso:**
  - [ ] Cambiar `backgroundColor: "none"` por `backgroundColor: "transparent"`.
  - [ ] Reemplazar el `ScrollView` por `FlatList` usando `ListHeaderComponent` para el `DonutChart` cuando las categorías se carguen dinámicamente.

### 4.2 Virtualizar listas en `Goals` y revisar `Settings`
- **Archivos:** `src/app/(tabs)/goals.tsx` (línea 28), `src/app/(tabs)/settings.tsx` (línea 148)
- **Problema:** `Goals` renderiza tarjetas dentro de un `ScrollView` plano; al crecer las metas del usuario, renderizará todo de golpe.
- **Solución paso a paso:**
  - [ ] En `goals.tsx`, migrar a `FlatList` poniendo `GoalHero` y los botones de filtro en `ListHeaderComponent`.
  - [ ] En `settings.tsx`, mantener `ScrollView` solo si las secciones son fijas y cortas (o migrar a `SectionList` si crece).

### 4.3 Optimizar `<Canvas>` con `<Blur>` por tarjeta en `GoalCardLg`
- **Archivo:** `src/components/features/goals/goal-card-lg.tsx` (líneas 139–170)
- **Problema:** Cada tarjeta con `status === "New"` monta un `<Canvas>` independiente de Skia con `<RadialGradient>` morado y `<Blur blur={20} />`, lo que añade carga innecesaria de GPU en listas.
- **Solución paso a paso:**
  - [ ] Eliminar el `<Canvas>` decorativo con `<Blur>` dentro de la tarjeta y usar un estilo nativo ligero (borde o fondo sutil del tema).

---

## Fase 5 — Pulido de UI y Copy (`Minor`)

### 5.1 Etiquetas claras y datos dinámicos en `GoalCardLg`
- **Archivo:** `src/components/features/goals/goal-card-lg.tsx` (líneas 55, 102, 191, 294)
- **Problema:** 3 botones solo dicen `"Details"` y la tarjeta `"New"` tiene `"20%"`, `<Badge text="Category" />` y `<Badge text="New" />` fijos en el JSX.
- **Solución paso a paso:**
  - [ ] Cambiar `"Details"` por una acción específica (`"View goal"` o `"Ver meta"`).
  - [ ] Recibir el porcentaje, categoría y estado por props en lugar de valores hardcodeados.

### 5.2 Simplificar saludo y sombra de brillo
- **Archivos:** `src/components/layout/logo-header.tsx` (línea 26), `src/components/layout/custom-tab-bar.tsx` (línea 785)
- **Solución paso a paso:**
  - [ ] En `logo-header.tsx`: reemplazar `"Welcome Back!"` por un subtítulo más directo a la acción (ej. `"Sign in to your account"`).
  - [ ] En `custom-tab-bar.tsx`: cambiar `shadowColor: "#0066FF"` por una sombra neutra (`#000000`) con menor opacidad para dar profundidad sin efecto neón.

---

## Fase 6 — Checklist de Verificación Final

- [ ] **Transiciones:** Abrir `/transaction/form`, `/notification`, `/conversion` y volver atrás en **modo oscuro** y **modo claro** -> verificar 0 flashes blancos.
- [ ] **Teclado (Android e iOS):** Tocar inputs en `login.tsx` y `pin-screen.tsx`, escribir y cerrar el teclado -> verificar retorno inmediato y sin espacio colgado.
- [ ] **Safe Area (iPhone y Android):** Comparar `Home`, `Goals`, `Transactions` y `Settings` -> verificar que el `paddingTop` sea consistente bajo el notch/Dynamic Island y en Android.
- [ ] **Validación técnica:**
  - Ejecutar `npx tsc --noEmit` (0 errores).
  - Ejecutar `node .agents/skills/unslop-anything/scripts/detect.js src --platform mobile --json` para confirmar reducción de hallazgos.
