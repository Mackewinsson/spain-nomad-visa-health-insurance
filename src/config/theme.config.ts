export interface ThemeConfig {
  colorScheme: "dark" | "light";
  bgBase: string;
  surface: string;
  surfaceHover: string;
  surfaceElevated: string;
  accent: string;
  accentHover: string;
  accentText: string;
  textPrimary: string;
  textMuted: string;
  badgeSuccess: string;
  borderSubtle: string;
}

export const themeConfig: ThemeConfig = {
  colorScheme: "dark",
  bgBase: "#090E14",
  surface: "#101923",
  surfaceHover: "#172433",
  surfaceElevated: "#1F2F42",
  accent: "#14B8A6",
  accentHover: "#0D9488",
  accentText: "#042421",
  textPrimary: "#F8FAFC",
  textMuted: "#94A3B8",
  badgeSuccess: "#5EEAD4",
  borderSubtle: "rgba(255,255,255,0.10)",
};

export function getThemeCssVars(): Record<string, string> {
  return {
    "--theme-bg": themeConfig.bgBase,
    "--theme-surface": themeConfig.surface,
    "--theme-surface-hover": themeConfig.surfaceHover,
    "--theme-surface-elevated": themeConfig.surfaceElevated,
    "--theme-accent": themeConfig.accent,
    "--theme-accent-hover": themeConfig.accentHover,
    "--theme-accent-text": themeConfig.accentText,
    "--theme-text": themeConfig.textPrimary,
    "--theme-muted": themeConfig.textMuted,
    "--theme-badge": themeConfig.badgeSuccess,
    "--theme-border": themeConfig.borderSubtle,
  };
}
