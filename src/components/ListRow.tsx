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
};

export function ListRow(props: ListRowProps) {
  const theme = () => useUiTheme(props.theme);
  const interactive = () => Boolean(props.onPress);
  const a11yLabel = () => (props.description ? `${props.title}, ${props.description}` : props.title);

  const rowContent = () => (
    <View
      style={{
        minHeight: props.compact ? 54 : 64,
        paddingHorizontal: 16,
        paddingVertical: 10,
        flexDirection: "row",
        alignItems: "center",
        gap: 12,
        backgroundColor: theme().colors.surface,
        borderBottomWidth: props.last ? 0 : 1,
        borderBottomColor: theme().colors.separator,
        opacity: props.disabled ? 0.5 : 1,
      }}
    >
      <If when={props.leading}>
        {(el) => <View style={{ width: 40, alignItems: "center", justifyContent: "center" }}>{el()}</View>}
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
        {(el) => <View style={{ minWidth: 24, alignItems: "flex-end", justifyContent: "center" }}>{el()}</View>}
      </If>
    </View>
  );

  return (
    <If when={interactive()} else={rowContent()}>
      <NshButton
        accessibilityLabel={a11yLabel()}
        disabled={Boolean(props.disabled)}
        onPress={() => {
          if (!props.disabled) props.onPress?.();
        }}
        style={{ padding: 0, backgroundColor: theme().colors.surface }}
      >
        {rowContent()}
      </NshButton>
    </If>
  );
}
