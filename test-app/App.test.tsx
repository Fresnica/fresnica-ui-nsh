import { expect, open, test } from "nsh/test";

function allText(app: Awaited<ReturnType<typeof open>>): string {
  return app.texts().join("\n");
}

test("Button variants, disabled, and loading states", async () => {
  const app = await open("./App.tsx");
  await app.press("Primary btn");
  await app.press("Secondary btn");
  await app.press("Quiet btn");
  await app.press("Danger btn");
  expect(allText(app)).toContain("press=4");

  expect(app.enabled("Disabled btn")).toBe(false);
  expect(app.enabled("Loading default")).toBe(false);
  expect(app.enabled("Loading custom")).toBe(false);
  expect(app.shows("Loading")).toBe(true);
  expect(app.shows("Saving...")).toBe(true);
  expect(allText(app)).toContain("press=4");
});

test("Header back, centered title layout, and IconButton disabled states", async () => {
  const app = await open("./App.tsx");
  expect(app.layout("UI Harness")).not.toBeNull();
  await app.press("Go back");
  await app.press("Header action");
  expect(allText(app)).toContain("back=1 icon=1");
  expect(app.enabled("Disabled icon")).toBe(false);
});

test("Field typing, error text, and disabled state", async () => {
  const app = await open("./App.tsx");
  await app.type("Memo input", "hello world");
  expect(allText(app)).toContain("Value: hello world");
  expect(app.shows("Invalid address")).toBe(true);
  expect(app.enabled("Disabled input")).toBe(false);
});

test("SearchField typing and clear button", async () => {
  const app = await open("./App.tsx");
  await app.type("Search assets", "xlm");
  expect(allText(app)).toContain("Search: xlm");
  await app.press("Clear search");
  expect(allText(app)).toContain("Search: ");
});

test("SegmentedControl (nsh/base Tabs) switches selected key", async () => {
  const app = await open("./App.tsx");
  expect(allText(app)).toContain("Segment: first");
  await app.press("View mode, Tab Two");
  expect(allText(app)).toContain("Segment: second");
});

test("Card, Chip (Toggle/Button), and SwitchRow (nsh/base Switch)", async () => {
  const app = await open("./App.tsx");
  expect(app.shows("Default card content")).toBe(true);
  expect(allText(app)).toContain("Chip: off");
  await app.press("Filter chip");
  expect(allText(app)).toContain("Chip: on");
  await app.press("Select pill");
  expect(allText(app)).toContain("schip=1");

  expect(allText(app)).toContain("Switch: off");
  await app.press("Hide balances");
  expect(allText(app)).toContain("Switch: on");
  expect(app.enabled("Locked switch")).toBe(false);
});

test("ListRow interactive, selected, disabled, and static", async () => {
  const app = await open("./App.tsx");
  await app.press("Interactive row, Tap to increment");
  await app.press("Selected row, Highlighted state");
  expect(allText(app)).toContain("row=2");
  expect(app.enabled("Disabled row, Cannot tap")).toBe(false);
  expect(app.shows("Static row")).toBe(true);
  expect(app.shows("No press handler")).toBe(true);
});

test("Toast renders and dismisses cleanly", async () => {
  const app = await open("./App.tsx");
  expect(app.shows("Saved changes")).toBe(true);
  await app.press("Dismiss toast");
  expect(app.shows("Saved changes")).toBe(false);
});

test("Modal (Sheet) opens with headerTrailing/footer and closes", async () => {
  const app = await open("./App.tsx");
  await app.press("Open modal");
  expect(app.shows("Sample Sheet")).toBe(true);
  expect(app.shows("HeaderExtra")).toBe(true);
  expect(app.shows("Sheet body content")).toBe(true);
  expect(app.shows("Sheet footer")).toBe(true);
  await app.press("Close");
  expect(allText(app)).toContain("close=1");
});

test("Dialog (nsh/base Dialog) opens with title/description and closes", async () => {
  const app = await open("./App.tsx");
  await app.press("Open dialog");
  expect(app.shows("Confirm Action")).toBe(true);
  expect(app.shows("Proceed with reset?")).toBe(true);
  await app.press("Close dialog");
  expect(allText(app)).toContain("dclose=1");
});

test("FresnicaUiProvider switches locale and theme live", async () => {
  const app = await open("./App.tsx");
  await app.press("Locale ZH");
  expect(app.shows("加载中")).toBe(true);
  await app.press("Open modal");
  await app.press("关闭");
  expect(allText(app)).toContain("close=1");

  await app.press("Locale TW");
  expect(app.shows("載入中")).toBe(true);

  const lightBg = app.viewStyle("Primary btn")?.backgroundColor;
  await app.press("Toggle theme");
  expect(allText(app)).toContain("Mode: dark");
  expect(app.viewStyle("Primary btn")?.backgroundColor).not.toBe(lightBg);
});

test("Static display components, Progress, and StateView action render cleanly", async () => {
  const app = await open("./App.tsx");
  expect(app.shows("Info message")).toBe(true);
  expect(app.shows("Error message")).toBe(true);
  expect(app.shows("Positive badge")).toBe(true);
  expect(app.shows("Display text")).toBe(true);
  expect(app.shows("Muted supporting")).toBe(true);
  expect(app.shows("Empty state")).toBe(true);

  await app.press("Retry action");
  expect(allText(app)).toContain("action=1");
});
