import { Text, type JSX } from "nsh";
import { Button as NshButton, Toggle } from "nsh/base";
import { useUiTheme } from "../ui-context";
import type { AppTheme } from "../tokens";

export type ChipVariant = "selectable" | "select";

export type ChipProps = {
  theme?: AppTheme;
  label: string;
  variant?: ChipVariant;
  selected?: boolean;
  onPress: () => void;
  disabled?: boolean;
  trailing?: JSX.Element;
  accessibilityLabel?: string;
  borderColor?: string;
  selectedBorderColor?: string;
  selectedTextColor?: string;
};

export function Chip(props: ChipProps) {
  const theme = () => useUiTheme(props.theme);
  const isSelect = () => props.variant === "select";
  const selected = () => Boolean(props.selected);

  const containerStyle = () => ({
    flexDirection: "row" as const,
    alignItems: "center" as const,
    gap: 6,
    minHeight: isSelect() ? 36 : 38,
    paddingHorizontal: 12,
    paddingVertical: isSelect() ? 7 : 8,
    borderRadius: theme().radii.control,
    borderWidth: theme().sizes.border,
    borderColor: !isSelect() && selected()
      ? (props.selectedBorderColor ?? theme().colors.primary)
      : (props.borderColor ?? theme().colors.border),
    backgroundColor: theme().colors.surface,
    opacity: props.disabled ? 0.5 : 1,
  });

  const labelContent = () => (
    <>
      <Text
        style={{
          color: !isSelect() && selected()
            ? (props.selectedTextColor ?? theme().colors.primary)
            : theme().colors.contentPrimary,
          fontSize: isSelect() ? 14 : 13,
          fontWeight: "600",
        }}
      >
        {props.label}
      </Text>
      <If when={props.trailing}>{(el) => el()}</If>
    </>
  );

  return (
    <If
      when={isSelect()}
      else={
        <Toggle
          pressed={selected()}
          disabled={Boolean(props.disabled)}
          accessibilityLabel={props.accessibilityLabel ?? props.label}
          onChange={() => {
            if (!props.disabled) props.onPress();
          }}
          activeStyle={{ backgroundColor: theme().colors.surfaceRaised }}
          style={containerStyle()}
        >
          {labelContent()}
        </Toggle>
      }
    >
      <NshButton
        disabled={Boolean(props.disabled)}
        accessibilityLabel={props.accessibilityLabel ?? props.label}
        onPress={() => {
          if (!props.disabled) props.onPress();
        }}
        activeStyle={{ backgroundColor: theme().colors.surfaceRaised }}
        style={containerStyle()}
      >
        {labelContent()}
      </NshButton>
    </If>
  );
}
