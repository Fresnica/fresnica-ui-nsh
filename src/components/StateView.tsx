import { Text, View, type JSX } from "nsh";
import { useUiTheme } from "../ui-context";
import type { AppTheme, StateViewTone } from "../tokens";

export type StateViewProps = {
  theme?: AppTheme;
  tone?: StateViewTone;
  title: string;
  description?: string;
  action?: JSX.Element;
  icon?: JSX.Element;
};

export function StateView(props: StateViewProps) {
  const theme = () => useUiTheme(props.theme);
  return (
    <View
      style={{
        alignItems: "center",
        justifyContent: "center",
        padding: theme().spacing.xl,
        gap: theme().spacing.sm,
      }}
    >
      <If when={props.icon}>{(el) => el()}</If>
      <Text
        style={{
          color: theme().colors.contentPrimary,
          fontSize: theme().typography.sectionTitle,
          fontWeight: "700",
          textAlign: "center",
        }}
      >
        {props.title}
      </Text>
      <If when={props.description}>
        {(desc) => (
          <Text
            style={{
              color: theme().colors.contentSecondary,
              fontSize: theme().typography.body,
              lineHeight: 22,
              textAlign: "center",
            }}
          >
            {desc()}
          </Text>
        )}
      </If>
      <If when={props.action}>
        {(el) => <View style={{ marginTop: theme().spacing.sm }}>{el()}</View>}
      </If>
    </View>
  );
}
