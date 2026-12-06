import { TouchableOpacity, View, StyleSheet } from "react-native";
import Icon from "@/components/ui/app-icon";
import useTheme from "@/hooks/useTheme";
import {Text} from "@/components/ui/text";
import Logo from "@/components/layout/logo"

export const LogoHeader = () => {
  const { isDark, toggleTheme } = useTheme();

  return (
    <View style={styles.headerContainer}>
      <TouchableOpacity
        onPress={toggleTheme}
        style={{ position: "absolute", top: -40, right: -20, padding: 10 }}
      >
        <Icon
          name={isDark ? "sunny" : "moon"}
          library="Ionicons"
          size={24}
          color={isDark ? "#000000" : "#000"}
        />
      </TouchableOpacity>
      <Logo />
      <View style={{ alignItems: "center", marginTop: 20 }}>
        <Text className="text-2xl font-bold">
          Welcome Back!
        </Text>
        <Text
          className={`text-base font-medium ${isDark ? "text-[#00bcd4]" : "text-theme"}`}
          
          //ustomStyles={{ color: isDark ? "#00bcd4" : theme.t100 }}
        >
          Welcome back we missed you
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  headerContainer: {
    alignItems: "center",
    marginBottom: 50,
  },
});
