import {
  KeyboardAvoidingView,
  ScrollView,
  StyleSheet,
  StatusBar,
  TextInput,
  TouchableOpacity,
  Pressable,
  Platform,
  View,
  Text,
} from "react-native";
import { useState } from "react";
import { useRouter } from "expo-router";
import { LinearGradient } from "expo-linear-gradient";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { ArrowLeft, Mail, Lock, Eye, EyeOff } from "lucide-react-native";
import Svg, { Path } from "react-native-svg";
import BackgroundShapeLayout from "@/components/layout/background-shape-layout";
import useTheme from "../hooks/useTheme";

function GoogleLogo({ size = 18 }: { size?: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24">
      <Path
        fill="#4285F4"
        d="M23.745 12.27c0-.79-.07-1.54-.19-2.27h-11.3v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"
      />
      <Path
        fill="#34A853"
        d="M12.255 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96h-3.98v3.09C3.515 21.3 7.615 24 12.255 24z"
      />
      <Path
        fill="#FBBC05"
        d="M5.525 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62h-3.98a11.86 11.86 0 0 0 0 10.76l3.98-3.09z"
      />
      <Path
        fill="#EA4335"
        d="M12.255 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C18.205 1.19 15.495 0 12.255 0c-4.64 0-8.74 2.7-10.71 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z"
      />
    </Svg>
  );
}

function AppleLogo({
  size = 18,
  color = "#FFFFFF",
}: {
  size?: number;
  color?: string;
}) {
  return (
    <Svg width={size} height={size} viewBox="0 0 24 24">
      <Path
        fill={color}
        d="M17.05 20.28c-.98.95-2.05.88-3.08.4-1.09-.5-2.08-.48-3.24 0-1.44.62-2.2.44-3.06-.4C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z"
      />
    </Svg>
  );
}

export default function Login() {
  const { globalStyles, theme, isDark } = useTheme();
  const router = useRouter();
  const insets = useSafeAreaInsets();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [focusedField, setFocusedField] = useState<"email" | "password" | null>(
    null,
  );

  const handleLogin = () => {
    if (email.trim() !== "" && password !== "") {
      router.push("/pin-screen");
    }
  };

  const textPrimary = isDark ? "#FFFFFF" : "#111827";
  const textSecondary = isDark ? "rgba(255, 255, 255, 0.65)" : "#4B5563";
  const placeholderColor = isDark ? "rgba(255, 255, 255, 0.5)" : "#6B7280";
  const inputBg = isDark
    ? "rgba(16, 15, 20, 0.72)"
    : "rgba(255, 255, 255, 0.88)";
  const inputBorder = isDark
    ? "rgba(0, 109, 255, 0.35)"
    : "rgba(0, 86, 210, 0.25)";
  const inputBorderFocused = theme.t100;
  const dividerColor = isDark
    ? "rgba(255, 255, 255, 0.2)"
    : "rgba(107, 114, 128, 0.3)";

  return (
    <View style={{ flex: 1, backgroundColor: globalStyles.background }}>
      <StatusBar barStyle={isDark ? "light-content" : "dark-content"} />
      <BackgroundShapeLayout />

      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : undefined}
        style={styles.container}
        keyboardVerticalOffset={0}
      >
        <ScrollView
          contentContainerStyle={[
            styles.scrollContent,
            {
              paddingTop: Math.max(insets.top + 12, 24),
              paddingBottom: Math.max(insets.bottom + 20, 28),
            },
          ]}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
          bounces={false}
        >
          {/* Botón circular superior de regreso */}
          <View style={styles.topBar}>
            <TouchableOpacity
              onPress={() => {
                if (router.canGoBack()) {
                  router.back();
                }
              }}
              activeOpacity={0.75}
              accessibilityLabel="Go back"
              style={[
                styles.backButton,
                {
                  backgroundColor: isDark
                    ? "rgba(16, 15, 20, 0.72)"
                    : "rgba(255, 255, 255, 0.88)",
                  borderColor: isDark ? theme.t60 : theme.t40,
                },
              ]}
            >
              <ArrowLeft size={20} color={textPrimary} strokeWidth={2} />
            </TouchableOpacity>
          </View>

          {/* Contenido principal del formulario */}
          <View style={styles.formWrapper}>
            {/* Encabezado */}
            <View style={styles.headerBlock}>
              <Text style={[styles.title, { color: textPrimary }]}>
                Welcome Back
              </Text>
              <Text style={[styles.subtitle, { color: textSecondary }]}>
                Login to view daily finance Updates
              </Text>
            </View>

            {/* Campo Email */}
            <View style={styles.fieldGroup}>
              <Text style={[styles.label, { color: textPrimary }]}>Email</Text>
              <View
                style={[
                  styles.inputContainer,
                  {
                    backgroundColor: inputBg,
                    borderColor:
                      focusedField === "email"
                        ? inputBorderFocused
                        : inputBorder,
                  },
                ]}
              >
                <Mail size={18} color={placeholderColor} strokeWidth={1.8} />
                <TextInput
                  style={[styles.input, { color: textPrimary }]}
                  placeholder="Enter your email"
                  placeholderTextColor={placeholderColor}
                  value={email}
                  onChangeText={setEmail}
                  onFocus={() => setFocusedField("email")}
                  onBlur={() => setFocusedField(null)}
                  keyboardType="email-address"
                  autoCapitalize="none"
                  autoCorrect={false}
                  accessibilityLabel="Email"
                />
              </View>
            </View>

            {/* Campo Password */}
            <View style={styles.fieldGroup}>
              <Text style={[styles.label, { color: textPrimary }]}>
                Password
              </Text>
              <View
                style={[
                  styles.inputContainer,
                  {
                    backgroundColor: inputBg,
                    borderColor:
                      focusedField === "password"
                        ? inputBorderFocused
                        : inputBorder,
                  },
                ]}
              >
                <Lock size={18} color={placeholderColor} strokeWidth={1.8} />
                <TextInput
                  style={[styles.input, { color: textPrimary }]}
                  placeholder="Enter your password"
                  placeholderTextColor={placeholderColor}
                  value={password}
                  onChangeText={setPassword}
                  onFocus={() => setFocusedField("password")}
                  onBlur={() => setFocusedField(null)}
                  secureTextEntry={!showPassword}
                  accessibilityLabel="Password"
                />
                <TouchableOpacity
                  onPress={() => setShowPassword((prev) => !prev)}
                  hitSlop={10}
                  accessibilityLabel={
                    showPassword ? "Hide password" : "Show password"
                  }
                >
                  {showPassword ? (
                    <Eye size={19} color={textSecondary} strokeWidth={1.8} />
                  ) : (
                    <EyeOff size={19} color={textSecondary} strokeWidth={1.8} />
                  )}
                </TouchableOpacity>
              </View>
            </View>

            {/* Fila Remember me + Forgot Password */}
            <View style={styles.optionsRow}>
              <Pressable
                onPress={() => setRememberMe((prev) => !prev)}
                style={styles.rememberRow}
                accessibilityRole="switch"
                accessibilityState={{ checked: rememberMe }}
                accessibilityLabel="Remember me"
              >
                <View
                  style={[
                    styles.switchTrack,
                    {
                      backgroundColor: rememberMe
                        ? theme.t100
                        : isDark
                          ? "rgba(255, 255, 255, 0.18)"
                          : "rgba(0, 0, 0, 0.18)",
                    },
                  ]}
                >
                  <View
                    style={[
                      styles.switchThumb,
                      rememberMe
                        ? styles.switchThumbOn
                        : styles.switchThumbOff,
                    ]}
                  />
                </View>
                <Text style={[styles.optionText, { color: textPrimary }]}>
                  Remember me
                </Text>
              </Pressable>

              <TouchableOpacity activeOpacity={0.7}>
                <Text style={[styles.optionText, { color: textPrimary }]}>
                  Forgot Password?
                </Text>
              </TouchableOpacity>
            </View>

            {/* Botón principal Log in */}
            <TouchableOpacity
              onPress={handleLogin}
              activeOpacity={0.85}
              style={styles.loginButtonWrapper}
            >
              <LinearGradient
                colors={isDark ? ["#338BFF", theme.t100] : [theme.t100, "#004199"]}
                start={{ x: 0, y: 0.5 }}
                end={{ x: 1, y: 0.5 }}
                style={styles.loginButton}
              >
                <Text style={styles.loginButtonText}>Log in</Text>
              </LinearGradient>
            </TouchableOpacity>

            {/* Divisor "or continue with" */}
            <View style={styles.dividerRow}>
              <View
                style={[styles.dividerLine, { backgroundColor: dividerColor }]}
              />
              <Text style={[styles.dividerText, { color: textSecondary }]}>
                or continue with
              </Text>
              <View
                style={[styles.dividerLine, { backgroundColor: dividerColor }]}
              />
            </View>

            {/* Botones sociales Google / Apple */}
            <View style={styles.socialRow}>
              <TouchableOpacity
                activeOpacity={0.75}
                style={[
                  styles.socialButton,
                  {
                    backgroundColor: inputBg,
                    borderColor: inputBorder,
                  },
                ]}
              >
                <GoogleLogo size={18} />
                <Text style={[styles.socialText, { color: textPrimary }]}>
                  Google
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                activeOpacity={0.75}
                style={[
                  styles.socialButton,
                  {
                    backgroundColor: inputBg,
                    borderColor: inputBorder,
                  },
                ]}
              >
                <AppleLogo size={19} color={textPrimary} />
                <Text style={[styles.socialText, { color: textPrimary }]}>
                  Apple
                </Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Pie de pantalla: Create an account */}
          <View style={styles.footer}>
            <Text style={[styles.footerMuted, { color: textSecondary }]}>
              Don&apos;t have an account?{" "}
            </Text>
            <TouchableOpacity activeOpacity={0.7}>
              <Text style={[styles.footerLink, { color: textPrimary }]}>
                Create an account
              </Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    zIndex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: 24,
    justifyContent: "space-between",
  },
  topBar: {
    alignItems: "flex-start",
    marginBottom: 24,
  },
  backButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    borderWidth: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  formWrapper: {
    flex: 1,
    justifyContent: "center",
  },
  headerBlock: {
    marginBottom: 28,
  },
  title: {
    fontSize: 30,
    fontWeight: "600",
    letterSpacing: -0.3,
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 15,
    fontWeight: "400",
  },
  fieldGroup: {
    marginBottom: 18,
  },
  label: {
    fontSize: 14,
    fontWeight: "500",
    marginBottom: 8,
  },
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    height: 54,
    borderRadius: 14,
    borderWidth: 1,
    paddingHorizontal: 16,
    gap: 12,
  },
  input: {
    flex: 1,
    fontSize: 15,
    paddingVertical: 0,
  },
  optionsRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: 2,
    marginBottom: 26,
  },
  rememberRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  switchTrack: {
    width: 42,
    height: 24,
    borderRadius: 12,
    padding: 3,
    justifyContent: "center",
  },
  switchThumb: {
    width: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: "#FFFFFF",
  },
  switchThumbOn: {
    alignSelf: "flex-end",
  },
  switchThumbOff: {
    alignSelf: "flex-start",
  },
  optionText: {
    fontSize: 13,
    fontWeight: "500",
  },
  loginButtonWrapper: {
    borderRadius: 9999,
    overflow: "hidden",
    marginBottom: 26,
  },
  loginButton: {
    height: 54,
    borderRadius: 9999,
    alignItems: "center",
    justifyContent: "center",
  },
  loginButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "600",
  },
  dividerRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    marginBottom: 22,
  },
  dividerLine: {
    flex: 1,
    height: StyleSheet.hairlineWidth,
  },
  dividerText: {
    fontSize: 13,
    fontWeight: "400",
  },
  socialRow: {
    flexDirection: "row",
    gap: 14,
  },
  socialButton: {
    flex: 1,
    height: 52,
    borderRadius: 14,
    borderWidth: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
  },
  socialText: {
    fontSize: 15,
    fontWeight: "500",
  },
  footer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginTop: 28,
  },
  footerMuted: {
    fontSize: 14,
  },
  footerLink: {
    fontSize: 14,
    fontWeight: "600",
  },
});
