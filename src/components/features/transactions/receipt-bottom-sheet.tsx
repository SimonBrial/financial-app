import React, { useCallback } from "react";
import { StyleSheet, Alert } from "react-native";
import {
  BottomSheetBackdrop,
  BottomSheetModal,
  BottomSheetView,
} from "@gorhom/bottom-sheet";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import Typography from "@/components/ui/typography";
import ModalItems from "@/components/layout/modal-items";
import useTheme from "@/hooks/useTheme";

interface ReceiptBottomSheetProps {
  sheetRef: React.RefObject<BottomSheetModal | null>;
  onReceiptSelected: (uri: string) => void;
  title?: string;
}

export default function ReceiptBottomSheet({
  sheetRef,
  onReceiptSelected,
  title = "Attach Receipt",
}: ReceiptBottomSheetProps) {
  const { sizes } = useTheme();
  const insets = useSafeAreaInsets();

  const handleTakePhoto = () => {
    sheetRef.current?.dismiss();
    // Simulate photo taking
    Alert.alert("Camera", "Photo capture simulated.", [
      {
        text: "OK",
        onPress: () => onReceiptSelected("mock-uri-from-camera.jpg"),
      },
    ]);
  };

  const handleChooseFromGallery = () => {
    sheetRef.current?.dismiss();
    // Simulate gallery pick
    Alert.alert("Gallery", "Gallery selection simulated.", [
      {
        text: "OK",
        onPress: () => onReceiptSelected("mock-uri-from-gallery.jpg"),
      },
    ]);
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
          name="camera"
          library="Ionicons"
          title="Take Photo"
          description="Use camera to snap a receipt"
          variant="light"
          color="white"
          iconSize={26}
          onPress={handleTakePhoto}
        />

        <ModalItems
          name="image"
          library="Ionicons"
          title="Choose from Gallery"
          description="Select a receipt photo from gallery"
          variant="light"
          color="white"
          iconSize={26}
          onPress={handleChooseFromGallery}
        />
      </BottomSheetView>
    </BottomSheetModal>
  );
}

const styles = StyleSheet.create({
  contentContainer: {
    paddingHorizontal: 20,
    paddingTop: 12,
  },
});
