import { TextClassContext } from "@/components/ui/text";
import { cn } from "@/lib/utils";
import * as AccordionPrimitive from "@rn-primitives/accordion";
import { Platform, Pressable, View } from "react-native";
import Animated, {
  Easing,
  interpolate,
  useAnimatedStyle,
  useDerivedValue,
  useSharedValue,
  withTiming,
} from "react-native-reanimated";
import { cssInterop } from "nativewind";

cssInterop(AccordionPrimitive.Root, { className: "style" });
cssInterop(AccordionPrimitive.Item, { className: "style" });
cssInterop(AccordionPrimitive.Header, { className: "style" });
cssInterop(AccordionPrimitive.Trigger, { className: "style" });
cssInterop(AccordionPrimitive.Content, { className: "style" });

function Accordion({
  children,
  ref,
  ...props
}: Omit<React.ComponentProps<typeof AccordionPrimitive.Root>, "asChild">) {
  return (
    <AccordionPrimitive.Root
      {...(props as AccordionPrimitive.RootProps)}
      asChild={Platform.OS !== "web"}
    >
      <View>{children}</View>
    </AccordionPrimitive.Root>
  );
}

function AccordionItem({
  children,
  className,
  value,
  ...props
}: React.ComponentProps<typeof AccordionPrimitive.Item> & {
  className?: string;
}) {
  return (
    <AccordionPrimitive.Item
      className={cn(
        "border-border border-b-0",
        Platform.select({ web: "last:border-b-0" }),
        className,
      )}
      value={value}
      asChild={Platform.OS !== "web"}
      {...props}
    >
      <View className="native:overflow-hidden">{children}</View>
    </AccordionPrimitive.Item>
  );
}

const Trigger = Platform.OS === "web" ? View : Pressable;

function AccordionTrigger({
  className,
  children,
  ...props
}: React.ComponentProps<typeof AccordionPrimitive.Trigger> & {
  children?: React.ReactNode;
  className?: string;
}) {
  return (
    <TextClassContext.Provider
      value={cn(
        "text-left text-sm font-medium",
        Platform.select({ web: "group-hover:underline" }),
      )}
    >
      <AccordionPrimitive.Header>
        <AccordionPrimitive.Trigger {...props} asChild>
          <Trigger
            className={cn(
              "flex-row items-start justify-between gap-4 rounded-md p-5 disabled:opacity-50",
              Platform.select({
                web: "focus-visible:border-ring focus-visible:ring-ring/50 flex flex-1 outline-none transition-all hover:underline focus-visible:ring-[3px] disabled:pointer-events-none [&[data-state=open]>svg]:rotate-180",
              }),
              className,
            )}
          >
            <>{children}</>
          </Trigger>
        </AccordionPrimitive.Trigger>
      </AccordionPrimitive.Header>
    </TextClassContext.Provider>
  );
}

const ACCORDION_EASING = Easing.bezier(0.25, 0.1, 0.25, 1);

function AccordionContent({
  className,
  children,
  ...props
}: React.ComponentProps<typeof AccordionPrimitive.Content> & {
  className?: string;
}) {
  const { isExpanded } = AccordionPrimitive.useItemContext();
  const contentHeight = useSharedValue(0);

  const progress = useDerivedValue(
    () =>
      withTiming(isExpanded ? 1 : 0, {
        duration: 280,
        easing: ACCORDION_EASING,
      }),
    [isExpanded],
  );

  const animatedContainerStyle = useAnimatedStyle(() => ({
    height: contentHeight.value * progress.value,
    opacity: interpolate(progress.value, [0, 0.3, 1], [0, 0.5, 1]),
  }));

  if (Platform.OS === "web") {
    return (
      <TextClassContext.Provider value="text-base">
        <AccordionPrimitive.Content
          className={cn(
            "overflow-hidden px-5",
            isExpanded ? "animate-accordion-down" : "animate-accordion-up",
          )}
          {...props}
        >
          <View className={cn("pb-5", className)}>{children}</View>
        </AccordionPrimitive.Content>
      </TextClassContext.Provider>
    );
  }

  return (
    <TextClassContext.Provider value="text-base">
      <AccordionPrimitive.Content forceMount asChild {...props}>
        <Animated.View
          pointerEvents={isExpanded ? "auto" : "none"}
          style={[{ overflow: "hidden" }, animatedContainerStyle]}
        >
          <View
            style={{ position: "absolute", top: 0, left: 0, right: 0 }}
            className={cn("px-5 pb-5", className)}
            onLayout={(event) => {
              const nextHeight = event.nativeEvent.layout.height;
              if (nextHeight > 0 && nextHeight !== contentHeight.value) {
                contentHeight.value = nextHeight;
              }
            }}
          >
            {children}
          </View>
        </Animated.View>
      </AccordionPrimitive.Content>
    </TextClassContext.Provider>
  );
}

export { Accordion, AccordionContent, AccordionItem, AccordionTrigger };
