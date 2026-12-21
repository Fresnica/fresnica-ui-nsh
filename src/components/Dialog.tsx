import { Text, View, type JSX } from "nsh";
import { Button as NshButton, Dialog as NshDialog } from "nsh/base";
import { useUiLocale, useUiTheme } from "../ui-context";
import type { AppTheme } from "../tokens";

export type DialogProps = {
  theme?: AppTheme;
  visible: boolean;
  title: string;
  description?: string;
  children?: JSX.Element;
  actions?: JSX.Element;
  onRequestClose: () => void;
  role?: "dialog" | "alertdialog";
  closeOnBackdropPress?: boolean;
  closeOnEscape?: boolean;
  closeAccessibilityLabel?: string;
  closeIcon?: JSX.Element;
};

export function Dialog(props: DialogProps) {
  const theme = () => useUiTheme(props.theme);
  const locale = () => useUiLocale();

  return (
    <NshDialog
      open={props.visible}
      animation="fade"
      role={props.role ?? "dialog"}
      accessibilityLabel={props.title}
      accessibilityDescription={props.description}
      closeOnBackdropPress={props.closeOnBackdropPress ?? true}
      closeOnEscape={props.closeOnEscape ?? true}
      onOpenChange={(e) => {
        if (!e.open) props.onRequestClose();
      }}
      backdropStyle={{
        backgroundColor: theme().colors.overlay,
      }}
      style={{
        width: "88%",
        maxWidth: 420,
        alignSelf: "center",
        backgroundColor: theme().colors.surface,
        borderRadius: theme().radii.lg,
        borderWidth: theme().sizes.border,
        borderColor: theme().colors.separator,
        padding: 20,
        gap: 14,
      }}
    >
      <View
        style={{
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 12,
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
        <NshButton
          accessibilityLabel={props.closeAccessibilityLabel ?? locale().close}
          onPress={props.onRequestClose}
          activeStyle={{ backgroundColor: theme().colors.surfaceRaised }}
          style={{
            width: 36,
            height: 36,
            borderRadius: 18,
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <If
            when={props.closeIcon}
            else={<Text style={{ color: theme().colors.contentSecondary, fontSize: 18 }}>×</Text>}
          >
            {(el) => el()}
          </If>
        </NshButton>
      </View>
      <If when={props.description}>
        {(desc) => (
          <Text
            style={{
              color: theme().colors.contentSecondary,
              fontSize: theme().typography.body,
            }}
          >
            {desc()}
          </Text>
        )}
      </If>
      <If when={props.children}>{(el) => el()}</If>
      <If when={props.actions}>
        {(el) => (
          <View style={{ flexDirection: "row", justifyContent: "flex-end", gap: 10 }}>
            {el()}
          </View>
        )}
      </If>
    </NshDialog>
  );
}
