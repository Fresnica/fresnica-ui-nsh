import { Text, View } from "nsh";
import { Switch } from "nsh/base";
import { useUiTheme } from "../ui-context";
import type { AppTheme } from "../tokens";

export type SwitchRowProps = {
  theme?: AppTheme;
  title: string;
  description?: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
  disabled?: boolean;
  last?: boolean;
  minHeight?: number;
  paddingHorizontal?: number;
  paddingVertical?: number;
  borderBottomColor?: string;
  accessibilityLabel?: string;
};

export function SwitchRow(props: SwitchRowProps) {
  const theme = () => useUiTheme(props.theme);
  return (
    <View
      style={{
        minHeight: props.minHeight ?? 58,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 12,
        paddingHorizontal: props.paddingHorizontal ?? 14,
        paddingVertical: props.paddingVertical ?? 11,
        borderBottomWidth: props.last ? 0 : 1,
        borderBottomColor: props.borderBottomColor ?? theme().colors.separator,
        backgroundColor: theme().colors.surface,
        opacity: props.disabled ? 0.5 : 1,
      }}
    >
      <View style={{ flex: 1, gap: 2 }}>
        <Text
          style={{
            color: theme().colors.contentBody ?? theme().colors.contentPrimary,
            fontSize: theme().typography.body,
            fontWeight: "600",
          }}
        >
          {props.title}
        </Text>
        <If when={props.description}>
          {(desc) => (
            <Text
              style={{
                color: theme().colors.contentSecondary,
                fontSize: theme().typography.supporting,
              }}
            >
              {desc()}
            </Text>
          )}
        </If>
      </View>
      <Switch
        accessibilityLabel={props.accessibilityLabel ?? props.title}
        checked={props.checked}
        disabled={Boolean(props.disabled)}
        onChange={(e) => {
          if (!props.disabled) props.onChange(e.checked);
        }}
        trackStyle={{
          width: 48,
          height: 28,
          borderRadius: theme().radii.pill,
          padding: 3,
          justifyContent: "center",
          alignItems: props.checked ? "flex-end" : "flex-start",
          backgroundColor: props.checked ? theme().colors.primary : theme().colors.border,
        }}
        thumbStyle={{
          width: 22,
          height: 22,
          borderRadius: theme().radii.pill,
          backgroundColor: "#FFFFFF",
        }}
      />
    </View>
  );
}
