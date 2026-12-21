import { Text, View, type JSX } from "nsh";
import { Button as NshButton, Input } from "nsh/base";
import { useUiLocale, useUiTheme } from "../ui-context";
import type { AppTheme } from "../tokens";

export type SearchFieldProps = {
  theme?: AppTheme;
  value: string;
  placeholder: string;
  onChange: (value: string) => void;
  leading?: JSX.Element;
  clearIcon?: JSX.Element;
  clearAccessibilityLabel?: string;
  accessibilityLabel?: string;
  disabled?: boolean;
  borderColor?: string;
};

export function SearchField(props: SearchFieldProps) {
  const theme = () => useUiTheme(props.theme);
  const locale = () => useUiLocale();

  return (
    <View
      focusWithinStyle={{ borderColor: theme().colors.primary }}
      style={{
        flexDirection: "row",
        alignItems: "center",
        gap: 10,
        minHeight: 46,
        paddingHorizontal: 14,
        borderRadius: 14,
        borderWidth: theme().sizes.border,
        borderColor: props.borderColor ?? theme().colors.separator,
        backgroundColor: theme().colors.surface,
        opacity: props.disabled ? 0.5 : 1,
      }}
    >
      <If when={props.leading}>{(el) => el()}</If>
      <Input
        accessibilityLabel={props.accessibilityLabel ?? props.placeholder}
        placeholder={props.placeholder}
        value={props.value}
        disabled={Boolean(props.disabled)}
        onChange={(e) => props.onChange(e.value)}
        style={{
          flex: 1,
          borderWidth: 0,
          paddingVertical: 8,
          paddingHorizontal: 0,
          fontSize: theme().typography.body,
          color: theme().colors.contentPrimary,
          placeholderColor: theme().colors.contentMuted,
          backgroundColor: "transparent",
        }}
      />
      <If when={props.value.length > 0 && !props.disabled}>
        <NshButton
          accessibilityLabel={props.clearAccessibilityLabel ?? locale().close}
          onPress={() => props.onChange("")}
          activeStyle={{ backgroundColor: theme().colors.surfaceRaised }}
          style={{
            width: 28,
            height: 28,
            borderRadius: 14,
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <If
            when={props.clearIcon}
            else={<Text style={{ color: theme().colors.contentMuted, fontSize: 16 }}>×</Text>}
          >
            {(el) => el()}
          </If>
        </NshButton>
      </If>
    </View>
  );
}
