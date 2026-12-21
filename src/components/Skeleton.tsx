import { View } from "nsh";
import { useUiTheme } from "../ui-context";
import type { AppTheme } from "../tokens";

export type SkeletonProps = {
  theme?: AppTheme;
  width?: number | `${number}%`;
  height?: number;
  radius?: number;
  accessibilityLabel: string;
};

export function Skeleton(props: SkeletonProps) {
  const theme = () => useUiTheme(props.theme);
  return (
    <View
      accessibilityLabel={props.accessibilityLabel}
      style={{
        width: props.width ?? "100%",
        height: props.height ?? 16,
        borderRadius: props.radius ?? 8,
        backgroundColor: theme().colors.surfaceRaised,
        overflow: "hidden",
      }}
    />
  );
}
