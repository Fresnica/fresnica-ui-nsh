import { Text, View, mount, signal } from "nsh";
import { Window } from "nsh/desktop";
import {
  Button,
  Card,
  Chip,
  Dialog,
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
  SearchField,
  SegmentedControl,
  Skeleton,
  StateView,
  StatusBadge,
  SwitchRow,
  Toast,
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
  const dialogOpen = signal(false);
  const dialogCloseCount = signal(0);
  const fieldVal = signal("");
  const disabledFieldVal = signal("Locked");
  const searchVal = signal("");
  const selectedSeg = signal("first");
  const switchOn = signal(false);
  const chipSelected = signal(false);
  const selectChipCount = signal(0);
  const toastVisible = signal(true);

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

        <Text>{`Counters: press=${pressCount()} back=${backCount()} icon=${iconCount()} row=${rowCount()} action=${actionCount()} close=${modalCloseCount()} dclose=${dialogCloseCount()} schip=${selectChipCount()}`}</Text>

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

        <SearchField
          value={searchVal()}
          placeholder="Search assets"
          clearAccessibilityLabel="Clear search"
          onChange={(v) => searchVal.set(v)}
        />
        <Text>{`Search: ${searchVal()}`}</Text>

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

        <Card variant="default">
          <Text>{"Default card content"}</Text>
          <View style={{ flexDirection: "row", gap: 8 }}>
            <Chip
              label="Filter chip"
              selected={chipSelected()}
              onPress={() => chipSelected.set(!chipSelected())}
            />
            <Chip
              label="Select pill"
              variant="select"
              onPress={() => selectChipCount.set(selectChipCount() + 1)}
            />
          </View>
          <Text>{`Chip: ${chipSelected() ? "on" : "off"}`}</Text>
        </Card>

        <Card variant="grouped">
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
          />
          <SwitchRow
            title="Hide balances"
            description="Toggle privacy"
            checked={switchOn()}
            onChange={(v) => switchOn.set(v)}
          />
          <SwitchRow
            title="Locked switch"
            checked={false}
            disabled={true}
            onChange={() => switchOn.set(true)}
            last={true}
          />
        </Card>
        <Text>{`Switch: ${switchOn() ? "on" : "off"}`}</Text>

        <If when={toastVisible()}>
          <Toast
            message="Saved changes"
            tone="positive"
            dismissAccessibilityLabel="Dismiss toast"
            onDismiss={() => toastVisible.set(false)}
          />
        </If>

        <Button label="Open modal" onPress={() => modalOpen.set(true)} />
        <Modal
          visible={modalOpen()}
          title="Sample Sheet"
          headerTrailing={<Text>{"HeaderExtra"}</Text>}
          footer={<Text>{"Sheet footer"}</Text>}
          onRequestClose={() => {
            modalCloseCount.set(modalCloseCount() + 1);
            modalOpen.set(false);
          }}
        >
          <Text>{"Sheet body content"}</Text>
        </Modal>

        <Button label="Open dialog" onPress={() => dialogOpen.set(true)} />
        <Dialog
          visible={dialogOpen()}
          role="alertdialog"
          title="Confirm Action"
          description="Proceed with reset?"
          closeAccessibilityLabel="Close dialog"
          actions={<Button label="Confirm reset" size="sm" onPress={() => dialogOpen.set(false)} />}
          onRequestClose={() => {
            dialogCloseCount.set(dialogCloseCount() + 1);
            dialogOpen.set(false);
          }}
        />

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
        <Progress value={0} indeterminate={true} accessibilityLabel="Indeterminate progress" />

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
