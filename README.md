# fresnica-ui-nsh

NSH `0.10+` adapter for the **Fresnica** design system, mirroring `@fresnica/ui-native` (`1.1.0-rc.1`) token-for-token and component-for-component.

## Included

- **Token contract** (verbatim from `@fresnica/ui-native`): `generatedTokens`, `nativeThemeColors.{light,dark}`, `nativeColorRoles`, `semanticColorRoles`, `resolveTheme`, `themes`.
- **Context & locales**: `FresnicaUiProvider`, `useUiTheme`, `useUiLocale`, `setUiTheme`, `setUiLocale`, `enUS`, `zhCN`, `zhTW`.
- **15 components**: `Button`, `Divider`, `Field`, `Header`, `IconButton`, `InlineMessage`, `ListRow`, `Modal`, `Progress`, `Screen`, `SegmentedControl`, `Skeleton`, `StateView`, `StatusBadge`, `Typography`.
- **Native interaction states**: `activeStyle` (`primaryPressed` / `surfaceRaised`) on interactive controls, `focusWithinStyle` on `Field`, true full-width centered `Header` title overlay, and `Sheet` `popupStyle` + `headerTrailing` support in `Modal`.

## Usage in an NSH app

```bash
nsh add https://github.com/Fresnica/fresnica-ui-nsh.git --tag v1.2.0
```

```tsx
import { FresnicaUiProvider, themes, Button, enUS } from "fresnica-ui-nsh";
```

## Verification

```bash
npm test
nsh check test-app && nsh test test-app
```

Runs `test-theme.mjs`, `check-native-contrast.mjs` (WCAG AA contrast gate), `test-component-contracts.mjs` (contract & state parity check), and headless NSH render/interaction tests across all 15 components plus `FresnicaUiProvider`.
