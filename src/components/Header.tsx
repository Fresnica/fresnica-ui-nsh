import { Text, View, type JSX } from "nsh";
import { Button as NshButton } from "nsh/base";
import { useUiTheme } from "../ui-context";
import type { AppTheme } from "../tokens";

export type HeaderProps = {
  theme?: AppTheme;
  title: string;
  subtitle?: string;
  leading?: JSX.Element;
  trailing?: JSX.Element;
  onBack?: () => void;
  backAccessibilityLabel?: string;
};

export function Header(props: HeaderProps) {
  const theme = () => useUiTheme(props.theme);
  return (
    <View
      style={{
        minHeight: 56,
        flexDirection: "row",
        alignItems: "center",
        paddingHorizontal: 16,
        paddingVertical: 6,
        gap: 8,
        backgroundColor: theme().colors.background,
        borderBottomWidth: 1,
        borderBottomColor: theme().colors.separator,
      }}
    >
      <View style={{ minWidth: 44, minHeight: 44, justifyContent: "center", alignItems: "flex-start" }}>
        <If
          when={Boolean(props.onBack)}
          else={<If when={props.leading}>{(el) => el()}</If>}
        >
          <NshButton
            accessibilityLabel={props.backAccessibilityLabel ?? "Back"}
            onPress={() => props.onBack?.()}
            style={{
              width: 44,
              height: 44,
              borderRadius: 22,
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <If when={props.leading}>{(el) => el()}</If>
          </NshButton>
        </If>
      </View>

      <View style={{ flex: 1, alignItems: "center", justifyContent: "center", gap: 1 }}>
        <Text
          style={{
            color: theme().colors.contentPrimary,
            fontSize: theme().typography.screenTitle,
            fontWeight: "700",
            textAlign: "center",
          }}
        >
          {props.title}
        </Text>
        <If when={props.subtitle}>
          {(sub) => (
            <Text
              style={{
                color: theme().colors.contentSecondary,
                fontSize: theme().typography.supporting,
                textAlign: "center",
              }}
            >
              {sub()}
            </Text>
          )}
        </If>
      </View>

      <View style={{ minWidth: 44, minHeight: 44, justifyContent: "center", alignItems: "flex-end" }}>
        <If when={props.trailing}>{(el) => el()}</If>
      </View>
    </View>
  );
}
