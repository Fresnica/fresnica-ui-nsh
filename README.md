# fresnica-ui-nsh

NSH `0.10+` adapter for the **Fresnica** design system, mirroring `@fresnica/ui-native` (`1.1.0-rc.1`) token-for-token and component-for-component, plus 6 proposed pure-UI extension primitives backed by `nsh/base`.

## Included

- **Token contract** (verbatim from `@fresnica/ui-native`): `generatedTokens`, `nativeThemeColors.{light,dark}`, `nativeColorRoles`, `semanticColorRoles`, `resolveTheme`, `themes`.
- **Context & locales**: `FresnicaUiProvider`, `useUiTheme`, `useUiLocale`, `setUiTheme`, `setUiLocale`, `enUS`, `zhCN`, `zhTW`.
- **15 core components** (1:1 contract with `@fresnica/ui-native`): `Button`, `Divider`, `Field`, `Header`, `IconButton`, `InlineMessage`, `ListRow`, `Modal` (`Sheet` with optional `detents` & `footer`), `Progress` (`nsh/base` `Progress`), `Screen`, `SegmentedControl` (`nsh/base` `Tabs`/`Tab`), `Skeleton`, `StateView`, `StatusBadge`, `Typography`.
- **6 proposed extension components** (pure UI, zero wallet logic; see `docs/rfc-fresnica-ui-extensions.md`): `Card`, `Chip` (`Toggle`/`Button`), `Dialog` (`nsh/base` `Dialog`), `SearchField` (`Input` + clear button), `SwitchRow` (`nsh/base` `Switch`), `Toast` (`nsh/base` `Toast`).
- **Native interaction states**: zero-JS-overhead `activeStyle` (`primaryPressed` / `surfaceRaised`) and `focusWithinStyle` on interactive controls.

## Usage in an NSH app

```bash
nsh add https://github.com/Fresnica/fresnica-ui-nsh.git --tag v1.3.0
```

```tsx
import { FresnicaUiProvider, themes, Button, SwitchRow, Toast, Dialog, Card, Chip, SearchField } from "fresnica-ui-nsh";
```

## Verification

```bash
npm test
nsh check test-app && nsh test test-app
```

Runs `test-theme.mjs`, `check-native-contrast.mjs`, `test-component-contracts.mjs` (21/21 components), and headless NSH render/interaction tests across all 21 components plus `FresnicaUiProvider`.
