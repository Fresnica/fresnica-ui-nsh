import { Scroll, View, type JSX } from "nsh";
import { useUiTheme } from "../ui-context";
import type { AppTheme } from "../tokens";

export type ScreenProps = {
  theme?: AppTheme;
  children: JSX.Element;
  scroll?: boolean;
  padded?: boolean;
};

export function Screen(props: ScreenProps) {
  const theme = () => useUiTheme(props.theme);
  const padded = () => props.padded ?? true;
  const content = () => (
    <View
      style={{
        flex: 1,
        gap: 16,
        padding: padded() ? theme().spacing.lg : 0,
      }}
    >
      {props.children}
    </View>
  );

  return (
    <If
      when={Boolean(props.scroll)}
      else={
        <View style={{ flex: 1, backgroundColor: theme().colors.background }}>
          {content()}
        </View>
      }
    >
      <Scroll style={{ flex: 1, backgroundColor: theme().colors.background }}>
        {content()}
      </Scroll>
    </If>
  );
}
