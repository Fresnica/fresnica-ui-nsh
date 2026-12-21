import { Text, type JSX } from "nsh";
import { Button as NshButton, Toast as NshToast } from "nsh/base";
import { useUiLocale, useUiTheme } from "../ui-context";
import type { AppTheme } from "../tokens";

export type ToastTone = "default" | "positive" | "warning" | "negative";

export type ToastProps = {
  theme?: AppTheme;
  message: string;
  onDismiss?: () => void;
  dismissAccessibilityLabel?: string;
  dismissIcon?: JSX.Element;
  tone?: ToastTone;
  role?: "status" | "alert";
  swipeDirection?: "right" | "left" | "up" | "down" | null;
  surfaceColor?: string;
  textColor?: string;
  dismissIconColor?: string;
};

export function Toast(props: ToastProps) {
  const theme = () => useUiTheme(props.theme);
  const locale = () => useUiLocale();

  const borderColor = () => {
    const t = theme();
    const tone = props.tone ?? "default";
    if (tone === "positive") return t.colors.positive;
    if (tone === "warning") return t.colors.warning;
    if (tone === "negative") return t.colors.negative;
    return t.colors.border;
  };

  return (
    <NshToast
      transitionStatus="ending"
      role={props.role ?? "status"}
      swipeDirection={props.swipeDirection === undefined ? "right" : props.swipeDirection}
      accessibilityLabel={props.message}
      onDismissRequest={props.onDismiss}
      style={{
        marginHorizontal: 12,
        marginVertical: 6,
        backgroundColor: props.surfaceColor ?? theme().colors.contentPrimary,
        borderRadius: theme().radii.base,
        paddingVertical: 8,
        paddingHorizontal: 12,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 8,
        borderWidth: theme().sizes.border,
        borderColor: borderColor(),
      }}
    >
      <Text
        style={{
          flex: 1,
          color: props.textColor ?? theme().colors.surface,
          fontSize: theme().typography.supporting,
          fontWeight: "500",
        }}
      >
        {props.message}
      </Text>
      <If when={Boolean(props.onDismiss)}>
        <NshButton
          accessibilityLabel={props.dismissAccessibilityLabel ?? locale().close}
          onPress={() => props.onDismiss?.()}
          activeStyle={{ opacity: 0.7 }}
          style={{
            width: 28,
            height: 28,
            borderRadius: 14,
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <If
            when={props.dismissIcon}
            else={
              <Text style={{ color: props.dismissIconColor ?? props.textColor ?? theme().colors.surface, fontSize: 16 }}>
                ×
              </Text>
            }
          >
            {(el) => el()}
          </If>
        </NshButton>
      </If>
    </NshToast>
  );
}
