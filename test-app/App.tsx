import { Text, View, mount, signal } from "nsh";
import { Window } from "nsh/desktop";
import {
  Button,
  Divider,
  Field,
  FresnicaUiProvider,
  Header,
  IconButton,
  InlineMessage,
  ListRow,
  Modal,
  Progress,
  Screen,
  SegmentedControl,
  Skeleton,
  StateView,
  StatusBadge,
  Typography,
  enUS,
  themes,
  zhCN,
  zhTW,
  type UiLocale,
} from "fresnica-ui-nsh";

function App() {
  const mode = signal<"light" | "dark">("light");
  const localeKey = signal<"en" | "zh" | "tw">("en");
  const pressCount = signal(0);
  const backCount = signal(0);
  const iconCount = signal(0);
  const rowCount = signal(0);
  const actionCount = signal(0);
  const modalOpen = signal(false);
  const modalCloseCount = signal(0);
  const fieldVal = signal("");
  const disabledFieldVal = signal("Locked");
  const selectedSeg = signal("first");

  const activeTheme = () => (mode() === "dark" ? themes.dark : themes.light);
  const activeLocale = (): UiLocale => {
    if (localeKey() === "zh") return zhCN;
    if (localeKey() === "tw") return zhTW;
    return enUS;
  };

  return (
    <FresnicaUiProvider theme={activeTheme()} locale={activeLocale()}>
      <Screen scroll={true}>
        <Header
          title="UI Harness"
          subtitle={`Mode: ${mode()}`}
          backAccessibilityLabel="Go back"
          onBack={() => backCount.set(backCount() + 1)}
          leading={<Text>{"<"}</Text>}
          trailing={
            <IconButton
              label="Header action"
              icon={<Text>{"+"}</Text>}
              onPress={() => iconCount.set(iconCount() + 1)}
            />
          }
        />

        <View style={{ flexDirection: "row", gap: 8 }}>
          <Button label="Toggle theme" variant="secondary" size="sm" onPress={() => mode.set(mode() === "light" ? "dark" : "light")} />
          <Button label="Locale ZH" variant="secondary" size="sm" onPress={() => localeKey.set("zh")} />
          <Button label="Locale TW" variant="secondary" size="sm" onPress={() => localeKey.set("tw")} />
          <Button label="Locale EN" variant="secondary" size="sm" onPress={() => localeKey.set("en")} />
        </View>

        <Text>{`Counters: press=${pressCount()} back=${backCount()} icon=${iconCount()} row=${rowCount()} action=${actionCount()} close=${modalCloseCount()}`}</Text>

        <View style={{ gap: 8 }}>
          <Button label="Primary btn" variant="primary" size="lg" onPress={() => pressCount.set(pressCount() + 1)} />
          <Button label="Secondary btn" variant="secondary" size="md" onPress={() => pressCount.set(pressCount() + 1)} />
          <Button label="Quiet btn" variant="quiet" size="sm" onPress={() => pressCount.set(pressCount() + 1)} />
          <Button label="Danger btn" variant="danger" onPress={() => pressCount.set(pressCount() + 1)} />
          <Button label="Disabled btn" disabled={true} onPress={() => pressCount.set(pressCount() + 1)} />
          <Button label="Loading default" loading={true} onPress={() => pressCount.set(pressCount() + 1)} />
          <Button label="Loading custom" loading={true} loadingLabel="Saving..." onPress={() => pressCount.set(pressCount() + 1)} />
          <IconButton label="Disabled icon" disabled={true} icon={<Text>{"x"}</Text>} onPress={() => iconCount.set(iconCount() + 1)} />
        </View>

        <Divider />

        <Field
          label="Memo input"
          value={fieldVal()}
          placeholder="Type memo"
          onChange={(v) => fieldVal.set(v)}
          supportingText={`Value: ${fieldVal()}`}
        />
        <Field
          label="Error input"
          value=""
          state="error"
          onChange={() => {}}
          supportingText="Invalid address"
        />
        <Field
          label="Disabled input"
          value={disabledFieldVal()}
          disabled={true}
          onChange={(v) => disabledFieldVal.set(v)}
        />

        <SegmentedControl
          accessibilityLabel="View mode"
          segments={[
            { key: "first", label: "Tab One" },
            { key: "second", label: "Tab Two" },
          ]}
          selectedKey={selectedSeg()}
          onChange={(k) => selectedSeg.set(k)}
        />
        <Text>{`Segment: ${selectedSeg()}`}</Text>

        <View>
          <ListRow
            title="Interactive row"
            description="Tap to increment"
            onPress={() => rowCount.set(rowCount() + 1)}
          />
          <ListRow
            title="Selected row"
            selected={true}
            description="Highlighted state"
            onPress={() => rowCount.set(rowCount() + 1)}
          />
          <ListRow
            title="Disabled row"
            description="Cannot tap"
            disabled={true}
            onPress={() => rowCount.set(rowCount() + 1)}
          />
          <ListRow
            title="Static row"
            description="No press handler"
            last={true}
          />
        </View>

        <Button label="Open modal" onPress={() => modalOpen.set(true)} />
        <Modal
          visible={modalOpen()}
          title="Sample Sheet"
          headerTrailing={<Text>{"HeaderExtra"}</Text>}
          onRequestClose={() => {
            modalCloseCount.set(modalCloseCount() + 1);
            modalOpen.set(false);
          }}
        >
          <Text>{"Sheet body content"}</Text>
        </Modal>

        <InlineMessage tone="info" message="Info message" />
        <InlineMessage tone="success" message="Success message" />
        <InlineMessage tone="warning" message="Warning message" />
        <InlineMessage tone="error" message="Error message" />

        <View style={{ flexDirection: "row", gap: 6 }}>
          <StatusBadge label="Positive badge" tone="positive" />
          <StatusBadge label="Negative badge" tone="negative" />
          <StatusBadge label="Warning badge" tone="warning" />
          <StatusBadge label="Neutral badge" tone="neutral" />
        </View>

        <Progress value={0.5} accessibilityLabel="Half progress" />
        <Progress value={-1} accessibilityLabel="Clamped low" />
        <Progress value={2} accessibilityLabel="Clamped high" />
        <Progress value={Number.NaN} accessibilityLabel="Clamped NaN" />

        <Skeleton accessibilityLabel="Loading skeleton" height={12} />

        <Typography variant="display">{"Display text"}</Typography>
        <Typography variant="screenTitle">{"Screen title text"}</Typography>
        <Typography variant="sectionTitle">{"Section title text"}</Typography>
        <Typography variant="action">{"Action text"}</Typography>
        <Typography variant="body">{"Body text"}</Typography>
        <Typography variant="supporting" muted={true}>{"Muted supporting"}</Typography>

        <StateView
          title="Empty state"
          description="Nothing here yet"
          action={<Button label="Retry action" onPress={() => actionCount.set(actionCount() + 1)} />}
        />
      </Screen>
    </FresnicaUiProvider>
  );
}

mount(() => <Window id="main">{() => <App />}</Window>);
