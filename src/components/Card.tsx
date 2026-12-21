import { View, type JSX } from "nsh";
import { useUiTheme } from "../ui-context";
import type { AppTheme } from "../tokens";

export type CardVariant = "default" | "grouped";

export type CardProps = {
  theme?: AppTheme;
  variant?: CardVariant;
  padding?: number;
  gap?: number;
  borderRadius?: number;
  borderColor?: string;
  children: JSX.Element;
};

export function Card(props: CardProps) {
  const theme = () => useUiTheme(props.theme);
  const grouped = () => props.variant === "grouped";

  return (
    <View
      style={{
        backgroundColor: theme().colors.surface,
        borderColor: props.borderColor ?? theme().colors.separator,
        borderWidth: theme().sizes.border,
        borderRadius: props.borderRadius ?? (grouped() ? 16 : theme().radii.lg),
        padding: grouped() ? 0 : (props.padding ?? 16),
        gap: grouped() ? 0 : (props.gap ?? 12),
        overflow: grouped() ? "hidden" : "visible",
      }}
    >
      {props.children}
    </View>
  );
}
