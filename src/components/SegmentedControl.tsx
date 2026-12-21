import { Text } from "nsh";
import { Tab, Tabs } from "nsh/base";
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
    <Tabs
      orientation="horizontal"
      accessibilityLabel={props.accessibilityLabel}
      indicatorStyle={{
        top: 3,
        bottom: 3,
        borderRadius: 9,
        backgroundColor: theme().colors.surface,
      }}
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
            <Tab
              selected={selected()}
              accessibilityLabel={`${props.accessibilityLabel}, ${seg().label}`}
              onPress={() => props.onChange(seg().key)}
              selectedStyle={{
                backgroundColor: theme().colors.surface,
              }}
              activeStyle={{ opacity: 0.85 }}
              style={{
                zIndex: 1,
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
            </Tab>
          );
        }}
      </Each>
    </Tabs>
  );
}
