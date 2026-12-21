# fresnica-ui-nsh

NSH `0.10+` adapter for the **Fresnica** design system, mirroring `@fresnica/ui-native` (`1.1.0-rc.1`) token-for-token and component-for-component.

## Included

- **Token contract** (verbatim from `@fresnica/ui-native`): `generatedTokens`, `nativeThemeColors.{light,dark}`, `nativeColorRoles`, `semanticColorRoles`, `resolveTheme`, `themes`.
- **Context & locales**: `FresnicaUiProvider`, `useUiTheme`, `useUiLocale`, `setUiTheme`, `setUiLocale`, `enUS`, `zhCN`, `zhTW`.
- **15 components**: `Button`, `Divider`, `Field`, `Header`, `IconButton`, `InlineMessage`, `ListRow`, `Modal`, `Progress`, `Screen`, `SegmentedControl`, `Skeleton`, `StateView`, `StatusBadge`, `Typography`.

## Usage in an NSH app

```bash
nsh add github:Fresnica/fresnica-ui-nsh
```

```tsx
import { FresnicaUiProvider, themes, Button, enUS } from "fresnica-ui-nsh";
```

## Verification

```bash
npm test
```

Runs `test-theme.mjs`, `check-native-contrast.mjs` (WCAG AA contrast gate), and `test-component-contracts.mjs` (1:1 contract parity check).
