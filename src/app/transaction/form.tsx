import React, { useState, useEffect, useRef } from "react";
import {
  KeyboardAvoidingView,
  StyleSheet,
  ScrollView,
  TextInput,
  Platform,
  View,
  Text,
} from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import dayjs from "dayjs";
import customParseFormat from "dayjs/plugin/customParseFormat";
dayjs.extend(customParseFormat);
import { Dropdown } from "react-native-element-dropdown";
import useTheme from "../../hooks/useTheme";
import Typography from "../../components/ui/typography";
import Button from "../../components/ui/button-own";
import Icon from "@/components/ui/app-icon";
import InputText, { getStandardInputTheme } from "../../components/ui/input-text";
import SegmentedControl from "@/components/charts/segment-control";
import { useTransactionStore } from "../../stores/useTransactionStore";
import { useCategoriesStore } from "../../stores/useCategoriesStore";
import { Transaction, CategoryCardProps } from "../../types/interface";
import { banks } from "../../utils/banks";
import categoriesData from "../../utils/categories";
import LocationBottomSheet from "@/components/features/transactions/location-bottom-sheet";
import ReceiptBottomSheet from "@/components/features/transactions/receipt-bottom-sheet";
import { BottomSheetModal } from "@gorhom/bottom-sheet";
import { useNotificationStore } from "../../stores/useNotificationStore";
import CalendarModal from "../../components/ui/calendar-modal";
import TimePickerModal from "../../components/ui/time-picker-modal";

export default function FormScreen() {
  const router = useRouter();
  const { sizes, globalStyles, theme, isDark } = useTheme();
  const inputTheme = getStandardInputTheme(isDark, theme.t100);
  const params = useLocalSearchParams<{ type?: string; id?: string }>();
  const { showNotification } = useNotificationStore();

  const isEditMode = !!params.id;
  const formType: "transaction" | "category" =
    params.type === "category" ? "category" : "transaction";
  const [focusedDropdown, setFocusedDropdown] = useState<
    "bank" | "category" | null
  >(null);

  // Zustand Stores
  const { transactions, addTransaction, editTransaction } =
    useTransactionStore();
  const { categories, addCategory, editCategory } = useCategoriesStore();

  // Bottom Sheet Refs
  const locationSheetRef = useRef<BottomSheetModal>(null);
  const receiptSheetRef = useRef<BottomSheetModal>(null);
  const calendarSheetRef = useRef<BottomSheetModal>(null);
  const timeSheetRef = useRef<BottomSheetModal>(null);

  // -----------------------------------------
  // TRANSACTION FORM STATE
  // -----------------------------------------
  const [txTitle, setTxTitle] = useState("");
  const [txAmount, setTxAmount] = useState("");
  const [txType, setTxType] = useState<"income" | "expense">("expense");
  const [txCategory, setTxCategory] = useState<string>("");
  const [txBank, setTxBank] = useState<string>("mercantil");

  // Date & Time Defaults
  const [txDate, setTxDate] = useState(dayjs().format("DD/MM/YYYY"));
  const [txTime, setTxTime] = useState(dayjs().format("hh:mm A"));

  // Tooltip Visibility States
  const [showDateTooltip, setShowDateTooltip] = useState(false);
  const [showTimeTooltip, setShowTimeTooltip] = useState(false);

  // Reusable bottom sheet selections
  const [locationCoords, setLocationCoords] = useState<{
    latitude: number;
    longitude: number;
  } | null>(null);
  const [attachedReceipt, setAttachedReceipt] = useState<string | null>(null);
  const [txDescription, setTxDescription] = useState("");

  // -----------------------------------------
  // CATEGORY FORM STATE
  // -----------------------------------------
  const [catTitle, setCatTitle] = useState("");
  const [catIcon, setCatIcon] = useState("layout-grid");
  const [catColor, setCatColor] = useState("#FF5733");

  // Load existing data if edit mode
  useEffect(() => {
    if (isEditMode) {
      if (formType === "transaction") {
        const existingTx = transactions.find((t) => t.id === params.id);
        if (existingTx) {
          setTxTitle(existingTx.title);
          setTxAmount(existingTx.amount.toString());
          setTxType(existingTx.type);
          setTxCategory(existingTx.category);
          setTxBank(existingTx.bank);
          if (existingTx.date) {
            setTxDate(dayjs(existingTx.date).format("DD/MM/YYYY"));
            setTxTime(dayjs(existingTx.date).format("hh:mm A"));
          }
          if (existingTx.latitude && existingTx.longitude) {
            setLocationCoords({
              latitude: existingTx.latitude,
              longitude: existingTx.longitude,
            });
          }
        }
      } else {
        const existingCat = categories.find(
          (c) => c.id.toString() === params.id,
        );
        if (existingCat) {
          setCatTitle(existingCat.title);
          setCatIcon(existingCat.icon);
          setCatColor(existingCat.color);
        }
      }
    }
  }, [isEditMode, formType, params.id, transactions, categories]);

  // Dropdown lists
  const bankDropdownData = banks.map((b) => ({
    label: b.name,
    value: b.shortName.toLowerCase(),
    code: b.code,
    color: b.colors?.primary || "#64748B",
  }));

  const categoryDropdownData = Array.from(
    new Set(categoriesData.flatMap((cat) => cat.Category)),
  ).map((name) => {
    const catObj = categoriesData.find((cat) => cat.Category.includes(name));
    return {
      label: name,
      value: name,
      icon: catObj?.Icon || "apps-outline",
      library: catObj?.Library || "Ionicons",
    };
  });

  const handleSaveTransaction = () => {
    if (!txTitle.trim()) {
      showNotification({
        type: "danger",
        title: "Required Field",
        description: "Transaction Name is required.",
      });
      return;
    }
    if (!txAmount) {
      showNotification({
        type: "danger",
        title: "Required Field",
        description: "Amount is required.",
      });
      return;
    }

    // Default icon/color from category or fallback
    const selectedCat = categoriesData.find((c) =>
      c.Category.includes(txCategory),
    );
    const txIcon = selectedCat?.Icon || "cash";
    const txLib = selectedCat?.Library || "Ionicons";
    const txColorStr = "#3b82f6"; // default base blue

    let parsedDate = new Date().toISOString();
    try {
      const parsed = dayjs(txDate + " " + txTime, "DD/MM/YYYY hh:mm A");
      if (parsed.isValid()) {
        parsedDate = parsed.toISOString();
      } else {
        console.warn(
          "Parsed date is invalid, using current date/time fallback.",
        );
      }
    } catch (e) {
      console.warn(
        "Failed to parse date/time, using current date/time fallback.",
        e,
      );
    }

    const payload: Omit<Transaction, "id"> = {
      title: txTitle,
      amount: parseFloat(txAmount),
      type: txType,
      category: txCategory || "General",
      icon: txIcon,
      library: txLib as any,
      bank: txBank as any,
      color: txColorStr,
      date: parsedDate,
      locationSave: !!locationCoords,
      ...(locationCoords
        ? {
            latitude: locationCoords.latitude,
            longitude: locationCoords.longitude,
          }
        : {}),
    };

    if (isEditMode && params.id) {
      editTransaction(params.id, payload);
      showNotification({
        type: "success",
        title: "Transaction Updated",
        description: "The transaction has been successfully updated.",
      });
    } else {
      addTransaction(payload);
      showNotification({
        type: "success",
        title: "Transaction Created",
        description: "The transaction has been successfully created.",
      });
    }
    router.back();
  };

  const handleSaveCategory = () => {
    if (!catTitle.trim()) {
      showNotification({
        type: "danger",
        title: "Required Field",
        description: "Please enter a category name.",
      });
      return;
    }

    const payload: Omit<CategoryCardProps, "id" | "createdAt"> = {
      title: catTitle,
      icon: catIcon,
      library: "Ionicons",
      share: false,
      color: catColor,
    };

    if (isEditMode && params.id) {
      editCategory(parseInt(params.id), payload);
      showNotification({
        type: "success",
        title: "Category Updated",
        description: "The category has been successfully updated.",
      });
    } else {
      addCategory(payload);
      showNotification({
        type: "success",
        title: "Category Created",
        description: "The category has been successfully created.",
      });
    }
    router.back();
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1, backgroundColor: globalStyles.background }}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      {/* Header */}
      <View
        style={[styles.header, { paddingTop: Platform.OS === "ios" ? 60 : 40 }]}
      >
        <Button
          iconLeft="chevron-left"
          library="Ionicons"
          type="ghost"
          size="lg"
          color={inputTheme.textPrimary}
          onPress={() => router.back()}
          padding={10}
        />
        <Typography
          fontSize={sizes.lg}
          bold
          customStyles={{ color: inputTheme.textPrimary }}
        >
          {isEditMode ? "Edit" : "New"}{" "}
          {formType === "transaction" ? "Transaction" : "Category"}
        </Typography>
        <View style={{ width: 44 }} />
      </View>

      <ScrollView
        contentContainerStyle={{ padding: sizes.md, paddingBottom: 100 }}
        keyboardShouldPersistTaps="handled"
      >
        {formType === "transaction" ? (
          /* TRANSACTION FORM */
          <View style={{ gap: sizes.md }}>
            {/* Amount */}
            <View style={{ alignItems: "center", marginVertical: sizes.lg }}>
              <Typography
                customStyles={{ color: inputTheme.placeholderColor }}
              >
                Amount
              </Typography>
              <View
                style={{
                  flexDirection: "row",
                  alignItems: "center",
                  marginTop: 8,
                }}
              >
                <TextInput
                  style={[
                    styles.amountInput,
                    { color: inputTheme.textPrimary },
                  ]}
                  keyboardType="numeric"
                  placeholder="100.00"
                  placeholderTextColor={inputTheme.placeholderColor}
                  accessibilityLabel="Amount"
                  value={txAmount}
                  onChangeText={setTxAmount}
                />
              </View>
            </View>

            {/* Type Toggle — mismo estilo curvo que la gráfica de barras del Home */}
            <SegmentedControl
              containerClassName={isDark ? "bg-zinc-800/90" : "bg-slate-200"}
              containerStyle={{ height: 52 }}
              selectedTextClassName="text-theme font-bold"
              textClassName={isDark ? "text-white" : "text-slate-500"}
              indicatorClassName={
                isDark ? "bg-zinc-900/80 border border-zinc-800" : "bg-white"
              }
              options={["Income", "Expense"]}
              selectedIndex={txType === "income" ? 0 : 1}
              onChange={(index) => setTxType(index === 0 ? "income" : "expense")}
            />

            {/* Title / Transaction Name */}
            <InputText
              label="Transaction Name"
              required
              placeholder="Transaction Name"
              value={txTitle}
              onChangeText={setTxTitle}
              iconName="layout-grid"
              iconLibrary="MaterialIcons"
              size="md"
            />

            {/* Date */}
            <View>
              <InputText
                label="Date"
                placeholder="DD/MM/YYYY"
                value={txDate}
                iconName="calendar"
                iconLibrary="Ionicons"
                size="md"
                onPress={() => calendarSheetRef.current?.present()}
                onInfoPress={() => setShowDateTooltip(!showDateTooltip)}
              />
              {showDateTooltip && (
                <View style={styles.tooltipBubble}>
                  <Icon
                    name="info"
                    library="Ionicons"
                    size={16}
                    color="#fff"
                    variant="light"
                  />
                  <Typography fontSize={12} txtWhite>
                    Defaults to current date.
                  </Typography>
                </View>
              )}
            </View>

            {/* Time */}
            <View>
              <InputText
                label="Time"
                placeholder="hh:mm A"
                value={txTime}
                iconName="clock"
                iconLibrary="Ionicons"
                size="md"
                onPress={() => timeSheetRef.current?.present()}
                onInfoPress={() => setShowTimeTooltip(!showTimeTooltip)}
              />
              {showTimeTooltip && (
                <View style={styles.tooltipBubble}>
                  <Icon
                    name="info"
                    library="Ionicons"
                    size={16}
                    color="#fff"
                    variant="light"
                  />
                  <Typography fontSize={12} txtWhite>
                    Defaults to current time.
                  </Typography>
                </View>
              )}
            </View>

            {/* Bank selection */}
            <View>
              <View style={styles.fieldLabelRow}>
                <Text
                  style={[styles.fieldLabel, { color: inputTheme.textPrimary }]}
                >
                  Select Bank
                </Text>
                <Text style={styles.requiredAsterisk}>*</Text>
              </View>
              <Dropdown
                style={[
                  styles.dropdown,
                  {
                    backgroundColor: inputTheme.inputBg,
                    borderColor:
                      focusedDropdown === "bank"
                        ? inputTheme.inputBorderFocused
                        : inputTheme.inputBorder,
                  },
                ]}
                containerStyle={[
                  styles.dropdownListContainer,
                  {
                    backgroundColor: inputTheme.dropdownListBg,
                    borderColor: inputTheme.inputBorder,
                  },
                ]}
                itemTextStyle={{ color: inputTheme.textPrimary, fontSize: 15 }}
                placeholderStyle={{
                  color: inputTheme.placeholderColor,
                  fontSize: 15,
                }}
                selectedTextStyle={{
                  color: inputTheme.textPrimary,
                  fontSize: 15,
                }}
                iconColor={inputTheme.placeholderColor}
                activeColor={inputTheme.dropdownActiveBg}
                data={bankDropdownData}
                maxHeight={250}
                labelField="label"
                valueField="value"
                placeholder="Select a bank"
                value={txBank}
                onFocus={() => setFocusedDropdown("bank")}
                onBlur={() => setFocusedDropdown(null)}
                onChange={(item) => setTxBank(item.value)}
                renderItem={(item) => (
                  <View
                    style={{
                      flexDirection: "row",
                      alignItems: "center",
                      gap: 10,
                      paddingHorizontal: 14,
                      paddingVertical: 12,
                    }}
                  >
                    <View
                      style={{
                        width: 10,
                        height: 10,
                        borderRadius: 5,
                        backgroundColor: item.color,
                      }}
                    />
                    <Typography
                      fontSize={12}
                      customStyles={{
                        color: inputTheme.placeholderColor,
                        minWidth: 34,
                      }}
                    >
                      {item.code}
                    </Typography>
                    <Typography
                      fontSize={14}
                      customStyles={{
                        color: inputTheme.textPrimary,
                        flex: 1,
                      }}
                    >
                      {item.label}
                    </Typography>
                  </View>
                )}
                renderLeftIcon={() => (
                  <Icon
                    name="piggy-bank"
                    library="MaterialCommunityIcons"
                    size={18}
                    color={inputTheme.placeholderColor}
                    variant="light"
                    style={{ marginRight: 12 }}
                  />
                )}
              />
            </View>

            {/* Category selection */}
            <View>
              <View style={styles.fieldLabelRow}>
                <Text
                  style={[styles.fieldLabel, { color: inputTheme.textPrimary }]}
                >
                  Select Category
                </Text>
                <Text style={styles.requiredAsterisk}>*</Text>
              </View>
              <Dropdown
                style={[
                  styles.dropdown,
                  {
                    backgroundColor: inputTheme.inputBg,
                    borderColor:
                      focusedDropdown === "category"
                        ? inputTheme.inputBorderFocused
                        : inputTheme.inputBorder,
                  },
                ]}
                containerStyle={[
                  styles.dropdownListContainer,
                  {
                    backgroundColor: inputTheme.dropdownListBg,
                    borderColor: inputTheme.inputBorder,
                  },
                ]}
                itemTextStyle={{ color: inputTheme.textPrimary, fontSize: 15 }}
                placeholderStyle={{
                  color: inputTheme.placeholderColor,
                  fontSize: 15,
                }}
                selectedTextStyle={{
                  color: inputTheme.textPrimary,
                  fontSize: 15,
                }}
                iconColor={inputTheme.placeholderColor}
                activeColor={inputTheme.dropdownActiveBg}
                data={categoryDropdownData}
                maxHeight={250}
                labelField="label"
                valueField="value"
                placeholder="Select a category"
                value={txCategory}
                onFocus={() => setFocusedDropdown("category")}
                onBlur={() => setFocusedDropdown(null)}
                onChange={(item) => setTxCategory(item.value)}
                renderLeftIcon={() => (
                  <Icon
                    name="layout-grid"
                    library="MaterialIcons"
                    size={18}
                    color={inputTheme.placeholderColor}
                    variant="light"
                    style={{ marginRight: 12 }}
                  />
                )}
              />
            </View>

            {/* Location Section */}
            <InputText
              label="Location"
              placeholder="Add location"
              value={locationCoords ? "Location Added" : ""}
              iconName={locationCoords ? "circle-check" : "map-pin"}
              iconLibrary="Ionicons"
              size="md"
              onPress={() => locationSheetRef.current?.present()}
              rightIcon={
                <Icon
                  name={locationCoords ? "check" : "plus"}
                  library="Ionicons"
                  size={18}
                  color={
                    locationCoords ? theme.t100 : inputTheme.placeholderColor
                  }
                  variant="light"
                />
              }
            />

            {/* Description Textarea */}
            <InputText
              label="Description"
              placeholder="Add Description"
              value={txDescription}
              onChangeText={setTxDescription}
              multiline
              size="md"
            />

            {/* Attach Receipt */}
            <InputText
              label="Receipt"
              placeholder="Attach Receipt"
              value={attachedReceipt ? "Receipt Attached" : ""}
              iconName="receipt"
              iconLibrary="Ionicons"
              size="md"
              onPress={() => receiptSheetRef.current?.present()}
              rightIcon={
                <Icon
                  name={attachedReceipt ? "check" : "plus"}
                  library="Ionicons"
                  size={18}
                  color={
                    attachedReceipt ? theme.t100 : inputTheme.placeholderColor
                  }
                  variant="light"
                />
              }
            />
          </View>
        ) : (
          /* CATEGORY FORM */
          <View style={{ gap: sizes.md }}>
            <InputText
              label="Category Name"
              required
              placeholder="Ex. Subscriptions"
              value={catTitle}
              onChangeText={setCatTitle}
              size="md"
            />

            <InputText
              label="Icon Name (Lucide)"
              placeholder="Ex. layout-grid"
              value={catIcon}
              onChangeText={setCatIcon}
              autoCapitalize="none"
              iconName="sparkles"
              size="md"
            />

            <InputText
              label="Color (Hex)"
              placeholder="#FF0000"
              value={catColor}
              onChangeText={setCatColor}
              autoCapitalize="none"
              iconName="palette"
              size="md"
            />
          </View>
        )}

        <View style={{ marginTop: sizes.xxxl }}>
          <Button
            text={
              formType === "transaction"
                ? "Create Transaction"
                : "Create Category"
            }
            type="filled"
            color={theme.t100}
            fullWidth
            onPress={
              formType === "transaction"
                ? handleSaveTransaction
                : handleSaveCategory
            }
          />
        </View>
      </ScrollView>

      {/* Reusable Bottom Sheets */}
      <LocationBottomSheet
        sheetRef={locationSheetRef}
        onLocationSelected={(lat, lng) =>
          setLocationCoords({ latitude: lat, longitude: lng })
        }
      />

      <ReceiptBottomSheet
        sheetRef={receiptSheetRef}
        onReceiptSelected={(uri) => setAttachedReceipt(uri)}
      />

      <CalendarModal
        sheetRef={calendarSheetRef}
        initialDate={dayjs(txDate, "DD/MM/YYYY").format("YYYY-MM-DD")}
        onDateSelected={(formattedDate) =>
          setTxDate(dayjs(formattedDate).format("DD/MM/YYYY"))
        }
      />

      <TimePickerModal
        sheetRef={timeSheetRef}
        initialTime={txTime}
        onTimeSelected={(formattedTime) => setTxTime(formattedTime)}
      />
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    paddingBottom: 10,
  },
  tabContainer: {
    flexDirection: "row",
    borderBottomWidth: 1,
    borderBottomColor: "rgba(255,255,255,0.1)",
  },
  tab: {
    flex: 1,
    alignItems: "center",
    paddingVertical: 15,
  },
  amountInput: {
    fontSize: 44,
    fontWeight: "bold",
    textAlign: "center",
    minWidth: 200,
  },
  typeToggleContainer: {
    flexDirection: "row",
    backgroundColor: "rgba(255, 255, 255, 0.03)",
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.05)",
    borderRadius: 12,
    padding: 4,
  },
  typeButton: {
    alignItems: "center",
    paddingVertical: 12,
    borderRadius: 8,
    justifyContent: "center",
  },
  activeTypeButton: {
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.08)",
  },
  input: {
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 16,
  },
  inputWrapper: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(255,255,255,0.03)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.1)",
    borderRadius: 8,
    paddingHorizontal: 12,
  },
  textInput: {
    flex: 1,
    paddingVertical: 12,
    paddingHorizontal: 10,
    fontSize: 16,
  },
  fieldLabelRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 8,
  },
  fieldLabel: {
    fontSize: 14,
    fontWeight: "500",
  },
  requiredAsterisk: {
    color: "#df1d31",
    marginLeft: 4,
    fontSize: 14,
    fontWeight: "600",
  },
  dropdown: {
    height: 54,
    borderWidth: 1,
    borderRadius: 14,
    paddingHorizontal: 16,
  },
  dropdownListContainer: {
    borderWidth: 1,
    borderRadius: 14,
    overflow: "hidden",
  },
  actionBlockButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(255, 255, 255, 0.03)",
    borderRadius: 8,
    paddingVertical: 18,
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.1)",
  },
  textarea: {
    backgroundColor: "rgba(255,255,255,0.03)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.1)",
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    color: "white",
    fontSize: 16,
    height: 100,
    textAlignVertical: "top",
  },
  infoIcon: {
    padding: 2,
  },
  tooltipBubble: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    padding: 8,
    borderRadius: 6,
    marginBottom: 8,
  },
});
