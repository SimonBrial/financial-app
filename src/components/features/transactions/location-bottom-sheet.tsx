import React, { useState, useCallback } from "react";
import {
  View,
  StyleSheet,
  Alert,
  Modal,
  Keyboard,
} from "react-native";
import * as Location from "expo-location";
import {
  BottomSheetBackdrop,
  BottomSheetModal,
  BottomSheetView,
} from "@gorhom/bottom-sheet";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import Typography from "@/components/ui/typography";
import Button from "@/components/ui/button-own";
import CustomMap from "@/components/ui/custom-map";
import ModalItems from "@/components/layout/modal-items";
import InputText from "@/components/ui/input-text";
import useTheme from "@/hooks/useTheme";

interface LocationBottomSheetProps {
  sheetRef: React.RefObject<BottomSheetModal | null>;
  onLocationSelected: (
    latitude: number,
    longitude: number,
    address?: string,
  ) => void;
  title?: string;
}

export default function LocationBottomSheet({
  sheetRef,
  onLocationSelected,
  title = "Location",
}: LocationBottomSheetProps) {
  const { sizes, theme } = useTheme();
  const insets = useSafeAreaInsets();
  const [isLoadingLocation, setIsLoadingLocation] = useState(false);
  const [isMapFullscreen, setIsMapFullscreen] = useState(false);

  // Default coords to center on map if no location exists
  const [tempLat, setTempLat] = useState(37.78825);
  const [tempLng, setTempLng] = useState(-122.4324);

  const handleUseCurrentLocation = async () => {
    sheetRef.current?.dismiss();
    setIsLoadingLocation(true);

    let { status } = await Location.requestForegroundPermissionsAsync();
    if (status !== "granted") {
      setIsLoadingLocation(false);
      Alert.alert(
        "Permission Denied",
        "Permission to access location was denied. Please enable it in your phone settings.",
      );
      return;
    }

    try {
      let location = await Location.getCurrentPositionAsync({});
      onLocationSelected(location.coords.latitude, location.coords.longitude);
      Alert.alert("Success", "Location updated successfully.");
    } catch (error) {
      Alert.alert(
        "Error",
        "Could not get current location. Please make sure location services are enabled.",
      );
    } finally {
      setIsLoadingLocation(false);
    }
  };

  const renderBackdrop = useCallback(
    (props: any) => (
      <BottomSheetBackdrop
        {...props}
        appearsOnIndex={0}
        disappearsOnIndex={-1}
        opacity={0.6}
      />
    ),
    [],
  );

  return (
    <>
      <BottomSheetModal
        ref={sheetRef}
        enableDynamicSizing={true}
        enableOverDrag={false}
        enablePanDownToClose={true}
        backdropComponent={renderBackdrop}
        backgroundStyle={{ backgroundColor: "#100F14" }}
        handleIndicatorStyle={{ backgroundColor: "rgba(255,255,255,0.5)" }}
      >
        <BottomSheetView
          style={[
            styles.contentContainer,
            { paddingBottom: Math.max(insets.bottom + 16, 28) },
          ]}
        >
          <Typography
            fontSize={sizes.lg}
            txtWhite
            bold
            customStyles={{ paddingBottom: sizes.sm, textAlign: "center" }}
          >
            {title}
          </Typography>

          <ModalItems
            name="locate-fixed"
            library="MaterialIcons"
            title="Use Current Location"
            description="Get location from GPS"
            variant="light"
            color="white"
            iconSize={26}
            loading={isLoadingLocation}
            onPress={handleUseCurrentLocation}
          />

          <ModalItems
            name="map"
            library="MaterialIcons"
            title="Add Manually"
            description="Select on map"
            variant="light"
            color="white"
            iconSize={26}
            onPress={() => {
              sheetRef.current?.dismiss();
              setIsMapFullscreen(true);
            }}
          />
        </BottomSheetView>
      </BottomSheetModal>

      {/* Fullscreen Map Modal */}
      <Modal
        visible={isMapFullscreen}
        animationType="slide"
        transparent={false}
        onRequestClose={() => setIsMapFullscreen(false)}
      >
        <View style={{ flex: 1, backgroundColor: "#100F14" }}>
          {/* Search Bar Overlay */}
          <View
            style={{
              position: "absolute",
              top: Math.max(insets.top + 12, 50),
              left: 20,
              right: 20,
              zIndex: 100,
            }}
          >
            <InputText
              iconName="search"
              iconLibrary="Ionicons"
              placeholder="Search address or place..."
              accessibilityLabel="Search address or place"
              returnKeyType="search"
              clearButtonMode="while-editing"
              onSubmitEditing={() => Keyboard.dismiss()}
              size="md"
            />
          </View>

          <CustomMap
            latitude={tempLat}
            longitude={tempLng}
            title="Selected Location"
            themeType="dark"
            interactive={true}
            height={100}
            onLocationSelect={(lat, lng) => {
              setTempLat(lat);
              setTempLng(lng);
            }}
          />

          {/* Bottom Actions Overlay */}
          <View style={styles.mapActionsContainer}>
            <Button
              text="Cancel"
              type="ghost"
              iconLeft="x"
              library="MaterialCommunityIcons"
              onPress={() => setIsMapFullscreen(false)}
              containerStyle={{
                flex: 1,
                backgroundColor: "rgba(255, 255, 255, 0.2)",
                borderColor: "rgb(255, 255, 255)",
                borderWidth: 1,
              }}
              color="white"
            />
            <Button
              text="Save Location"
              type="filled"
              iconLeft="save"
              library="MaterialIcons"
              color={theme.t100}
              onPress={() => {
                setIsMapFullscreen(false);
                onLocationSelected(tempLat, tempLng);
              }}
              containerStyle={{ flex: 1 }}
            />
          </View>
        </View>
      </Modal>
    </>
  );
}

const styles = StyleSheet.create({
  contentContainer: {
    paddingHorizontal: 20,
    paddingTop: 12,
  },
  modalItem: {
    flexDirection: "row",
    alignItems: "center",
    padding: 12,
    borderRadius: 8,
    backgroundColor: "rgba(255,255,255,0.02)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.05)",
  },
  iconWrapper: {
    width: 44,
    height: 44,
    borderRadius: 8,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  textWrapper: {
    flex: 1,
  },
  searchBarContainer: {
    position: "absolute",
    top: 50,
    left: 20,
    right: 20,
    zIndex: 100,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(30,30,30,0.9)",
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.1)",
  },
  mapActionsContainer: {
    position: "absolute",
    bottom: 40,
    left: 20,
    right: 20,
    zIndex: 100,
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 15,
  },
});
