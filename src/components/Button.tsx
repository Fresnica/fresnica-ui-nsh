import { Text, View, type JSX } from "nsh";
import { Button as NshButton } from "nsh/base";
import { useUiLocale, useUiTheme } from "../ui-context";
import { nativeThemeColors } from "../generated-token-contract";
import type { AppTheme, ButtonVariant, ControlSize } from "../tokens";

export type ButtonProps = {
  label: string;
  theme?: AppTheme;
  onPress?: () => void;
  variant?: ButtonVariant;
  size?: ControlSize;
  disabled?: boolean;
  loading?: boolean;
  loadingLabel?: string;
  icon?: JSX.Element;
  accessibilityLabel?: string;
  accessibilityHint?: string;
};

export function Button(props: ButtonProps) {
  const theme = () => useUiTheme(props.theme);
  const locale = () => useUiLocale();
  const variant = () => props.variant ?? "primary";
  const size = () => props.size ?? "md";
  const isDisabled = () => Boolean(props.disabled || props.loading);
  const displayLabel = () =>
    props.loading ? (props.loadingLabel ?? locale().loading) : props.label;

  const minHeight = () => {
    const t = theme();
    const s = size();
    if (s === "sm") return t.sizes.controlCompact;
    if (s === "lg") return t.sizes.controlLg;
    return t.sizes.controlBase;
  };

  const backgroundColor = () => {
    const t = theme();
    const v = variant();
    if (v === "primary") return t.colors.primary;
    if (v === "danger") return t.colors.negative;
    return "transparent";
  };

  const borderColor = () => {
    const t = theme();
    const v = variant();
    if (v === "primary") return t.colors.primary;
    if (v === "danger") return t.colors.negative;
    if (v === "secondary") return t.colors.primary;
    return "transparent";
  };

  const activeStyle = () => {
    const t = theme();
    const v = variant();
    if (v === "primary") {
      return {
        backgroundColor: t.colors.primaryPressed,
        borderColor: t.colors.primaryPressed,
      };
    }
    if (v === "danger") {
      return { opacity: 0.84 };
    }
    return {
      backgroundColor: t.colors.surfaceRaised,
    };
  };

  const foreground = () => {
    const t = theme();
    const v = variant();
    if (v === "danger") return t.colors.onDanger ?? nativeThemeColors.light.onDanger;
    if (v === "primary") return t.colors.onPrimary;
    return t.colors.primary;
  };

  return (
    <NshButton
      accessibilityLabel={props.accessibilityLabel ?? props.label}
      disabled={isDisabled()}
      onPress={() => {
        if (!isDisabled()) props.onPress?.();
      }}
      activeStyle={activeStyle()}
      style={{
        minWidth: 44,
        minHeight: minHeight(),
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: backgroundColor(),
        borderColor: borderColor(),
        borderWidth: theme().sizes.border,
        borderRadius: theme().radii.base,
        paddingHorizontal: theme().spacing.lg,
        paddingVertical: theme().spacing.sm,
        gap: theme().spacing.sm,
        opacity: isDisabled() ? 0.5 : 1,
      }}
    >
      <If when={props.icon}>{(el) => <View style={{ alignItems: "center", justifyContent: "center" }}>{el()}</View>}</If>
      <Text
        style={{
          color: foreground(),
          fontSize: theme().typography.action,
          fontWeight: "600",
          textAlign: "center",
        }}
      >
        {displayLabel()}
      </Text>
    </NshButton>
  );
}
