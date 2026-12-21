import { Text, View, type JSX } from "nsh";
import { useUiTheme } from "../ui-context";
import type { AppTheme } from "../tokens";

export type InlineMessageTone = "info" | "success" | "warning" | "error";
export type InlineMessageAnnouncementMode = "alert" | "passive";

export type InlineMessageProps = {
  theme?: AppTheme;
  message: string;
  tone?: InlineMessageTone;
  icon?: JSX.Element;
  announcementMode?: InlineMessageAnnouncementMode;
};

export function InlineMessage(props: InlineMessageProps) {
  const theme = () => useUiTheme(props.theme);
  const color = () => {
    const t = theme();
    const tone = props.tone ?? "info";
    if (tone === "success") return t.colors.positive;
    if (tone === "error") return t.colors.negative;
    if (tone === "warning") return t.colors.warning;
    return t.colors.primary;
  };

  return (
    <View
      style={{
        minHeight: 44,
        flexDirection: "row",
        alignItems: "center",
        borderColor: color(),
        padding: theme().spacing.md,
        borderWidth: theme().sizes.border,
        borderRadius: theme().radii.control,
        gap: theme().spacing.sm,
      }}
    >
      <If when={props.icon}>{(el) => el()}</If>
      <Text
        style={{
          flex: 1,
          color: theme().colors.contentBody ?? theme().colors.contentPrimary,
          fontSize: theme().typography.supporting,
        }}
      >
        {props.message}
      </Text>
    </View>
  );
}
