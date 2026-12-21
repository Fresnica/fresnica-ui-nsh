import { Scroll, Text, View, type JSX } from "nsh";
import { Button as NshButton, Sheet } from "nsh/base";
import { useUiLocale, useUiTheme } from "../ui-context";
import type { AppTheme } from "../tokens";

export type ModalProps = {
  theme?: AppTheme;
  visible: boolean;
  title: string;
  children: JSX.Element;
  onRequestClose: () => void;
  closeAccessibilityLabel?: string;
};

export function Modal(props: ModalProps) {
  const theme = () => useUiTheme(props.theme);
  const locale = () => useUiLocale();

  return (
    <Sheet
      open={props.visible}
      side="bottom"
      closeOnSwipe={true}
      closeOnBackdropPress={true}
      closeOnEscape={true}
      grabber={true}
      accessibilityLabel={props.title}
      onOpenChange={(e) => {
        if (!e.open) props.onRequestClose();
      }}
      backdropStyle={{ backgroundColor: theme().colors.overlay }}
      grabberStyle={{
        width: 38,
        height: 4,
        borderRadius: 2,
        backgroundColor: theme().colors.border,
      }}
      style={{
        backgroundColor: theme().colors.surface,
        borderTopLeftRadius: theme().radii.lg,
        borderTopRightRadius: theme().radii.lg,
        paddingHorizontal: 20,
        paddingBottom: 24,
        paddingTop: 10,
        gap: 16,
      }}
    >
      <View style={{ minHeight: 44, flexDirection: "row", alignItems: "center", gap: 12 }}>
        <Text
          style={{
            flex: 1,
            color: theme().colors.contentPrimary,
            fontSize: theme().typography.sectionTitle,
            fontWeight: "700",
          }}
        >
          {props.title}
        </Text>
        <NshButton
          accessibilityLabel={props.closeAccessibilityLabel ?? locale().close}
          onPress={props.onRequestClose}
          style={{
            width: 44,
            height: 44,
            borderRadius: 22,
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Text style={{ color: theme().colors.contentSecondary, fontSize: 20 }}>×</Text>
        </NshButton>
      </View>
      <Scroll>
        <View style={{ gap: 16, paddingBottom: 8 }}>{props.children}</View>
      </Scroll>
    </Sheet>
  );
}
