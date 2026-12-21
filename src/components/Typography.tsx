import { Text, type JSX } from "nsh";
import { useUiTheme } from "../ui-context";
import type { AppTheme } from "../tokens";

export type TypographyVariant =
  | "body"
  | "supporting"
  | "action"
  | "sectionTitle"
  | "screenTitle"
  | "display";

export type TypographyProps = {
  theme?: AppTheme;
  variant?: TypographyVariant;
  children: JSX.Element | string;
  muted?: boolean;
};

export function Typography(props: TypographyProps) {
  const theme = () => useUiTheme(props.theme);
  const variant = () => props.variant ?? "body";
  const foreground = () => {
    const t = theme();
    if (props.muted) return t.colors.contentMuted;
    if (variant() === "body") return t.colors.contentBody ?? t.colors.contentPrimary;
    return t.colors.contentPrimary;
  };
  const weight = () => {
    const v = variant();
    if (v === "display") return "700" as const;
    if (v === "action" || v === "sectionTitle" || v === "screenTitle") return "600" as const;
    return "400" as const;
  };

  return (
    <Text
      style={{
        color: foreground(),
        fontSize: theme().typography[variant()],
        fontWeight: weight(),
      }}
    >
      {props.children}
    </Text>
  );
}
