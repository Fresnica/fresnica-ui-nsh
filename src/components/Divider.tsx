import { View } from "nsh";
import { useUiTheme } from "../ui-context";
import type { AppTheme } from "../tokens";

export type DividerProps = {
  theme?: AppTheme;
  inset?: number;
};

export function Divider(props: DividerProps) {
  const theme = () => useUiTheme(props.theme);
  return (
    <View
      style={{
        height: 1,
        backgroundColor: theme().colors.separator,
        marginLeft: props.inset ?? 0,
      }}
    />
  );
}
