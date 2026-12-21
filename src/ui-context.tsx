import { signal, type JSX } from "nsh";
import type { AppTheme } from "./tokens";
import { themes } from "./theme";
import { enUS, type UiLocale } from "./locales";

export type FresnicaUiProviderProps = {
  theme?: AppTheme;
  locale?: UiLocale;
  children: JSX.Element;
};

const currentTheme = signal<AppTheme>(themes.light);
const currentLocale = signal<UiLocale>(enUS);

let themeSource: () => AppTheme = () => currentTheme();
let localeSource: () => UiLocale = () => currentLocale();

function normalizeLocale(locale?: UiLocale): UiLocale {
  if (!locale) {
    return enUS;
  }
  const runtimeLocale = locale as Partial<UiLocale>;
  return {
    close: runtimeLocale.close ?? enUS.close,
    loading: runtimeLocale.loading ?? enUS.loading,
  };
}

export function setUiTheme(theme: AppTheme): void {
  currentTheme.set(theme);
  themeSource = () => currentTheme();
}

export function setUiLocale(locale?: UiLocale): void {
  currentLocale.set(normalizeLocale(locale));
  localeSource = () => currentLocale();
}

export function FresnicaUiProvider(props: FresnicaUiProviderProps) {
  themeSource = () => props.theme ?? currentTheme();
  localeSource = () => normalizeLocale(props.locale ?? currentLocale());
  return props.children;
}

export function useUiTheme(override?: AppTheme): AppTheme {
  return override ?? themeSource();
}

export function useUiLocale(): UiLocale {
  return localeSource();
}
