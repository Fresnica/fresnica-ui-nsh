import { Text, View } from "nsh";
import { Button as NshButton } from "nsh/base";
import { useUiTheme } from "../ui-context";
import type { AppTheme } from "../tokens";

export type Segment = { key: string; label: string };

export type SegmentedControlProps = {
  theme?: AppTheme;
  segments: Segment[];
  selectedKey: string;
  onChange: (key: string) => void;
  accessibilityLabel: string;
};

export function SegmentedControl(props: SegmentedControlProps) {
  const theme = () => useUiTheme(props.theme);
  return (
    <View
      accessibilityLabel={props.accessibilityLabel}
      style={{
        minHeight: 50,
        padding: 3,
        borderRadius: 12,
        flexDirection: "row",
        gap: 3,
        backgroundColor: theme().colors.surfaceRaised,
      }}
    >
      <Each of={props.segments} key={(s) => s.key}>
        {(seg) => {
          const selected = () => seg().key === props.selectedKey;
          return (
            <NshButton
              accessibilityLabel={`${props.accessibilityLabel}, ${seg().label}`}
              onPress={() => props.onChange(seg().key)}
              activeStyle={{ opacity: 0.85 }}
              style={{
                minHeight: 44,
                minWidth: 44,
                flex: 1,
                paddingHorizontal: 12,
                borderRadius: 9,
                alignItems: "center",
                justifyContent: "center",
                backgroundColor: selected() ? theme().colors.surface : "transparent",
              }}
            >
              <Text
                style={{
                  color: selected() ? theme().colors.contentPrimary : theme().colors.contentSecondary,
                  fontSize: theme().typography.supporting,
                  fontWeight: selected() ? "600" : "400",
                  textAlign: "center",
                }}
              >
                {seg().label}
              </Text>
            </NshButton>
          );
        }}
      </Each>
    </View>
  );
}
