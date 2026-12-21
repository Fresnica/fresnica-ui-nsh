import { Scroll, Text, View, type JSX } from "nsh";
import { Button as NshButton, Sheet, type SheetDetent } from "nsh/base";
import type { StyleProp, ViewStyle } from "nsh/types";
import { useUiLocale, useUiTheme } from "../ui-context";
import type { AppTheme } from "../tokens";

export type ModalProps = {
  theme?: AppTheme;
  visible: boolean;
  title: string;
  children: JSX.Element;
  onRequestClose: () => void;
  closeAccessibilityLabel?: string;
  headerTrailing?: JSX.Element;
  closeIcon?: JSX.Element;
  maxHeight?: number | `${number}%`;
  scrollMaxHeight?: number;
  detents?: SheetDetent[];
  detent?: SheetDetent;
  onDetentChange?: (event: { detent: SheetDetent }) => void;
  footer?: JSX.Element;
  footerStyle?: StyleProp<ViewStyle>;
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
      detents={props.detents}
      detent={props.detent}
      onDetentChange={props.onDetentChange}
      footer={props.footer}
      footerStyle={props.footerStyle}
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
        alignSelf: "center",
        marginTop: 8,
        marginBottom: 4,
      }}
      popupStyle={{
        width: "100%",
        maxHeight: props.maxHeight ?? "86%",
        backgroundColor: theme().colors.surface,
        borderTopLeftRadius: theme().radii.lg,
        borderTopRightRadius: theme().radii.lg,
        borderTopWidth: 1,
        borderColor: theme().colors.separator,
        paddingTop: 6,
        paddingBottom: "env(safe-area-inset-bottom)",
      }}
    >
      <Scroll style={{ maxHeight: props.scrollMaxHeight ?? 560 }}>
        <View
          style={{
            paddingHorizontal: 18,
            paddingTop: 6,
            paddingBottom: 28,
            gap: 14,
            backgroundColor: theme().colors.surface,
          }}
        >
          <View
            style={{
              minHeight: 44,
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 10,
            }}
          >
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
            <View style={{ flexDirection: "row", alignItems: "center", gap: 4 }}>
              <If when={props.headerTrailing}>{(el) => el()}</If>
              <NshButton
                accessibilityLabel={props.closeAccessibilityLabel ?? locale().close}
                onPress={props.onRequestClose}
                activeStyle={{ backgroundColor: theme().colors.surfaceRaised }}
                style={{
                  width: 44,
                  height: 44,
                  borderRadius: 22,
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <If
                  when={props.closeIcon}
                  else={<Text style={{ color: theme().colors.contentSecondary, fontSize: 20 }}>×</Text>}
                >
                  {(el) => el()}
                </If>
              </NshButton>
            </View>
          </View>
          {props.children}
        </View>
      </Scroll>
    </Sheet>
  );
}
