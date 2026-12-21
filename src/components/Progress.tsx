import { Progress as NshProgress } from "nsh/base";
import { useUiTheme } from "../ui-context";
import type { AppTheme } from "../tokens";

export type ProgressProps = {
  theme?: AppTheme;
  value: number;
  accessibilityLabel: string;
  indeterminate?: boolean;
};

export function Progress(props: ProgressProps) {
  const theme = () => useUiTheme(props.theme);
  const pct = () => {
    const raw = Number.isNaN(props.value) ? 0 : props.value;
    const clamped = Math.max(0, Math.min(1, raw));
    return Math.round(clamped * 100);
  };

  return (
    <NshProgress
      value={props.indeterminate ? undefined : pct()}
      indeterminate={Boolean(props.indeterminate)}
      accessibilityLabel={props.accessibilityLabel}
      trackStyle={{
        height: 8,
        borderRadius: 4,
        backgroundColor: theme().colors.border,
        overflow: "hidden",
      }}
      indicatorStyle={{
        height: 8,
        borderRadius: 4,
        backgroundColor: theme().colors.primary,
      }}
    />
  );
}
