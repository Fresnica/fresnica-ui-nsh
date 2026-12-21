import { Text, View, type JSX } from "nsh";
import { Input } from "nsh/base";
import { useUiTheme } from "../ui-context";
import type { AppTheme, FieldState } from "../tokens";

export type FieldProps = {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  theme?: AppTheme;
  supportingText?: string;
  state?: FieldState;
  leading?: JSX.Element;
  trailing?: JSX.Element;
  labelTrailing?: JSX.Element;
  masked?: boolean;
  disabled?: boolean;
  accessibilityLabel?: string;
};

export function Field(props: FieldProps) {
  const theme = () => useUiTheme(props.theme);
  const isDisabled = () => props.state === "disabled" || Boolean(props.disabled);
  const visualState = (): FieldState => {
    if (isDisabled()) return "disabled";
    if (props.state === "error") return "error";
    if (props.state === "focused") return "focused";
    return "default";
  };

  const borderColor = () => {
    const t = theme();
    const s = visualState();
    if (s === "error") return t.colors.negative;
    if (s === "focused") return t.colors.primary;
    return t.colors.border;
  };

  return (
    <View style={{ gap: 6 }}>
      <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between", gap: 8 }}>
        <Text
          style={{
            color: theme().colors.contentSecondary,
            fontSize: theme().typography.supporting,
            fontWeight: "600",
          }}
        >
          {props.label}
        </Text>
        <If when={props.labelTrailing}>{(el) => el()}</If>
      </View>
      <View
        focusWithinStyle={{
          borderColor: visualState() === "error" ? theme().colors.negative : theme().colors.primary,
        }}
        style={{
          minHeight: 48,
          paddingHorizontal: 16,
          flexDirection: "row",
          alignItems: "center",
          gap: 8,
          backgroundColor: theme().colors.surface,
          borderColor: borderColor(),
          borderRadius: theme().radii.control,
          borderWidth: theme().sizes.border,
          opacity: isDisabled() ? 0.5 : 1,
        }}
      >
        <If when={props.leading}>{(el) => el()}</If>
        <Input
          accessibilityLabel={props.accessibilityLabel ?? props.label}
          placeholder={props.placeholder ?? ""}
          value={props.value}
          masked={Boolean(props.masked)}
          disabled={isDisabled()}
          onChange={(e) => props.onChange(e.value)}
          style={{
            flex: 1,
            minHeight: 44,
            borderWidth: 0,
            backgroundColor: "transparent",
            paddingVertical: 0,
            paddingHorizontal: 0,
            color: theme().colors.contentPrimary,
            placeholderColor: theme().colors.contentMuted,
            fontSize: theme().typography.body,
          }}
        />
        <If when={props.trailing}>{(el) => el()}</If>
      </View>
      <If when={props.supportingText}>
        {(msg) => (
          <Text
            style={{
              color: visualState() === "error" ? theme().colors.negative : theme().colors.contentMuted,
              fontSize: theme().typography.supporting,
              lineHeight: 18,
            }}
          >
            {msg()}
          </Text>
        )}
      </If>
    </View>
  );
}
