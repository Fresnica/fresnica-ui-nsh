import { Text, View, type JSX } from "nsh";
import { Button as NshButton } from "nsh/base";
import { useUiTheme } from "../ui-context";
import type { AppTheme } from "../tokens";

export type ListRowProps = {
  theme?: AppTheme;
  title: string;
  description?: string;
  leading?: JSX.Element;
  trailing?: JSX.Element;
  onPress?: () => void;
  disabled?: boolean;
  last?: boolean;
  compact?: boolean;
  selected?: boolean;
  selectedBackgroundColor?: string;
  accessibilityLabel?: string;
  minHeight?: number;
  paddingHorizontal?: number;
  paddingVertical?: number;
  borderBottomColor?: string;
};

export function ListRow(props: ListRowProps) {
  const theme = () => useUiTheme(props.theme);
  const interactive = () => Boolean(props.onPress);
  const a11yLabel = () =>
    props.accessibilityLabel ?? (props.description ? `${props.title}, ${props.description}` : props.title);

  const rowStyle = () => ({
    width: "100%" as const,
    minHeight: props.minHeight ?? (props.compact ? 54 : 64),
    paddingHorizontal: props.paddingHorizontal ?? 16,
    paddingVertical: props.paddingVertical ?? 10,
    flexDirection: "row" as const,
    alignItems: "center" as const,
    gap: 12,
    backgroundColor: props.selected
      ? (props.selectedBackgroundColor ?? theme().colors.surfaceRaised)
      : theme().colors.surface,
    borderBottomWidth: props.last ? 0 : 1,
    borderBottomColor: props.borderBottomColor ?? theme().colors.separator,
    opacity: props.disabled ? 0.5 : 1,
  });

  const innerContent = () => (
    <>
      <If when={props.leading}>
        {(el) => <View style={{ alignItems: "center", justifyContent: "center" }}>{el()}</View>}
      </If>
      <View style={{ flex: 1, gap: 3 }}>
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
      <If when={props.trailing}>
        {(el) => <View style={{ alignItems: "flex-end", justifyContent: "center" }}>{el()}</View>}
      </If>
    </>
  );

  return (
    <If
      when={interactive()}
      else={<View style={rowStyle()}>{innerContent()}</View>}
    >
      <NshButton
        accessibilityLabel={a11yLabel()}
        disabled={Boolean(props.disabled)}
        onPress={() => {
          if (!props.disabled) props.onPress?.();
        }}
        activeStyle={{ backgroundColor: theme().colors.surfaceRaised }}
        style={rowStyle()}
      >
        {innerContent()}
      </NshButton>
    </If>
  );
}
