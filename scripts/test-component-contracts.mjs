import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');
const read = (rel) => fs.readFileSync(path.join(root, rel), 'utf8');

const coreComponents = [
  'Button', 'Divider', 'Field', 'Header', 'IconButton',
  'InlineMessage', 'ListRow', 'Modal', 'Progress', 'Screen',
  'SegmentedControl', 'Skeleton', 'StateView', 'StatusBadge', 'Typography',
];
const extensionComponents = [
  'Card', 'Chip', 'Dialog', 'SearchField', 'SwitchRow', 'Toast',
];
const allComponents = [...coreComponents, ...extensionComponents];
const indexTs = read('src/index.ts');
for (const name of allComponents) {
  assert.ok(fs.existsSync(path.join(root, 'src/components', `${name}.tsx`)), `Missing component ${name}.tsx`);
  assert.match(indexTs, new RegExp(`export \{ ${name} \} from "./components/${name}"`), `Missing export ${name}`);
}

const uiContext = read('src/ui-context.tsx');
assert.match(uiContext, /themes\.light/);
assert.match(uiContext, /enUS/);
assert.match(uiContext, /runtimeLocale\.close \?\? enUS\.close/);
assert.match(uiContext, /runtimeLocale\.loading \?\? enUS\.loading/);

const locales = read('src/locales.ts');
assert.match(locales, /export const enUS: UiLocale/);
assert.match(locales, /export const zhCN: UiLocale/);
assert.match(locales, /export const zhTW: UiLocale/);

const button = read('src/components/Button.tsx');
assert.match(button, /controlCompact/);
assert.match(button, /controlBase/);
assert.match(button, /controlLg/);
assert.match(button, /radii\.base/);
assert.match(button, /typography\.action/);
assert.match(button, /v === "danger"/);
assert.match(button, /v === "secondary"/);
assert.match(button, /activeStyle/);
assert.match(button, /primaryPressed/);
assert.match(button, /surfaceRaised/);

const iconButton = read('src/components/IconButton.tsx');
assert.match(iconButton, /activeStyle/);
assert.match(iconButton, /surfaceRaised/);

const field = read('src/components/Field.tsx');
assert.match(field, /radii\.control/);
assert.match(field, /sizes\.border/);
assert.match(field, /typography\.body/);
assert.match(field, /minHeight: 48/);
assert.match(field, /focusWithinStyle/);

const header = read('src/components/Header.tsx');
assert.match(header, /minHeight: 56/);
assert.match(header, /typography\.screenTitle/);
assert.match(header, /position: "absolute"/);
assert.match(header, /pointerEvents: "none"/);
assert.match(header, /activeStyle/);

const listRow = read('src/components/ListRow.tsx');
assert.match(listRow, /64/);
assert.match(listRow, /typography\.body/);
assert.match(listRow, /typography\.supporting/);
assert.match(listRow, /selected/);
assert.match(listRow, /activeStyle/);

const progress = read('src/components/Progress.tsx');
assert.match(progress, /Progress as NshProgress/);
assert.match(progress, /indeterminate/);

const seg = read('src/components/SegmentedControl.tsx');
assert.match(seg, /Tabs/);
assert.match(seg, /Tab/);
assert.match(seg, /minHeight: 50/);
assert.match(seg, /selectedStyle/);

const modal = read('src/components/Modal.tsx');
assert.match(modal, /Sheet/);
assert.match(modal, /popupStyle/);
assert.match(modal, /headerTrailing/);
assert.match(modal, /detents/);
assert.match(modal, /footer/);

assert.match(read('src/components/SwitchRow.tsx'), /Switch/);
assert.match(read('src/components/Toast.tsx'), /Toast as NshToast/);
assert.match(read('src/components/Dialog.tsx'), /Dialog as NshDialog/);
assert.match(read('src/components/Chip.tsx'), /Toggle/);
assert.match(read('src/components/SearchField.tsx'), /focusWithinStyle/);
assert.match(read('src/components/Card.tsx'), /grouped/);

console.log(`Component contract checks passed (${allComponents.length}/21 components: 15 core + 6 extensions)`);
