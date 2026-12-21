import { type JSX } from "nsh";
import { Button as NshButton } from "nsh/base";
import { useUiTheme } from "../ui-context";
import type { AppTheme } from "../tokens";

export type IconButtonProps = {
  theme?: AppTheme;
  label: string;
  icon: JSX.Element;
  onPress?: () => void;
  disabled?: boolean;
};

export function IconButton(props: IconButtonProps) {
  const theme = () => useUiTheme(props.theme);
  return (
    <NshButton
      accessibilityLabel={props.label}
      disabled={Boolean(props.disabled)}
      onPress={() => {
        if (!props.disabled) props.onPress?.();
      }}
      activeStyle={{ backgroundColor: theme().colors.surfaceRaised }}
      style={{
        width: 44,
        height: 44,
        borderRadius: 22,
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "transparent",
        opacity: props.disabled ? 0.5 : 1,
      }}
    >
      {props.icon}
    </NshButton>
  );
}
