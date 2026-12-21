import { Text, View } from "nsh";
import { useUiTheme } from "../ui-context";
import type { AppTheme } from "../tokens";

export type StatusBadgeTone = "positive" | "negative" | "warning" | "neutral";

export type StatusBadgeProps = {
  theme?: AppTheme;
  label: string;
  tone?: StatusBadgeTone;
};

export function StatusBadge(props: StatusBadgeProps) {
  const theme = () => useUiTheme(props.theme);
  const color = () => {
    const t = theme();
    const tone = props.tone ?? "neutral";
    if (tone === "positive") return t.colors.positive;
    if (tone === "negative") return t.colors.negative;
    if (tone === "warning") return t.colors.warning;
    return t.colors.contentSecondary;
  };

  return (
    <View
      style={{
        minHeight: 28,
        paddingHorizontal: 10,
        alignItems: "center",
        justifyContent: "center",
        borderColor: color(),
        borderWidth: theme().sizes.border,
        borderRadius: theme().radii.pill,
      }}
    >
      <Text
        style={{
          color: color(),
          fontSize: theme().typography.supporting,
          fontWeight: "600",
        }}
      >
        {props.label}
      </Text>
    </View>
  );
}
