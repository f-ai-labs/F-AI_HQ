import { useEffect, useLayoutEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import icon from "../src/assets/ORGLOGO-transparent.png";
import AccountMenu from "./AccountMenu";
import StaggeredMenu from "../src/component/StaggeredMenu";
import { setSiteLanguage } from "../src/locales/translate";

type Language = "en" | "fr" | "hi" | "ru" | "de" | "ja" | "zh-CN";
type Theme = "dark" | "light";

const languages: { code: Language; label: string }[] = [
  { code: "en", label: "English" },
  { code: "fr", label: "Français" },
  { code: "hi", label: "हिन्दी" },
  { code: "ru", label: "Русский" },
  { code: "de", label: "Deutsch" },
  { code: "ja", label: "日本語" },
  { code: "zh-CN", label: "简体中文" },
];

const copy: Record<Language, {
  navigation: [string, string, string, string, string, string];
  menu: string;
  close: string;
  socials: string;
  language: string;
  theme: string;
  dark: string;
  light: string;
}> = {
  en: { navigation: ["Struct", "Mobile", "Benchmarks", "Docs", "Downloads", "Contact"], menu: "", close: "", socials: "Socials", language: "Language", theme: "Theme", dark: "Dark", light: "Light" },
  fr: { navigation: ["Struct", "Mobile", "Références", "Docs", "Téléchargements", "Contact"], menu: "", close: "", socials: "Réseaux sociaux", language: "Langue", theme: "Thème", dark: "Sombre", light: "Clair" },
  hi: { navigation: ["Struct", "मोबाइल", "बेंचमार्क", "दस्तावेज़", "डाउनलोड", "संपर्क"], menu: "म", close: "", socials: "सोशल", language: "भाषा", theme: "थीम", dark: "डार्क", light: "लाइट" },
  ru: { navigation: ["Struct", "Мобильное", "Сравнения", "Документы", "Загрузки", "Контакты"], menu: "", close: "", socials: "Соцсети", language: "Язык", theme: "Тема", dark: "Тёмная", light: "Светлая" },
  de: { navigation: ["Struct", "Mobil", "Vergleiche", "Doku", "Downloads", "Kontakt"], menu: "", close: "", socials: "Social Media", language: "Sprache", theme: "Design", dark: "Dunkel", light: "Hell" },
  ja: { navigation: ["Struct", "モバイル", "比較", "ドキュメント", "ダウンロード", "お問い合わせ"], menu: "", close: "", socials: "ソーシャル", language: "言語", theme: "テーマ", dark: "ダーク", light: "ライト" },
  "zh-CN": { navigation: ["Struct", "移动版", "基准测试", "文档", "下载", "联系"], menu: "", close: "", socials: "社交媒体", language: "语言", theme: "主题", dark: "深色", light: "浅色" },
};

const routes = ["/products/struct", "/products/struct-mobile", "/benchmarks", "/documentation", "/downloads", "/contact"];

const themeTokens: Record<Theme, Record<string, string>> = {
  dark: {
    "--bg": "#000000", "--bg-2": "#050505", "--surface": "rgba(16,16,16,.94)",
    "--surface-2": "#202020", "--surface-3": "rgba(8,8,8,.98)", "--ink": "#ffffff",
    "--ink-2": "#f0f0f0", "--muted": "#bdbdbd", "--faint": "#8f8f8f",
    "--accent": "#ffffff", "--accent-dark": "#ffffff", "--accent-wash": "rgba(255,255,255,.1)",
    "--line": "rgba(255,255,255,.14)", "--line-strong": "rgba(255,255,255,.3)",
    "--dark": "#000000", "--cream": "#111111",
    "--shadow-soft": "0 18px 40px -28px rgba(0,0,0,.65)",
    "--shadow-deep": "0 40px 80px -34px rgba(0,0,0,.75)",
  },
  light: {
    "--bg": "#ffffff", "--bg-2": "#f5f5f5", "--surface": "#ffffff",
    "--surface-2": "#eeeeee", "--surface-3": "rgba(255,255,255,.98)",
    "--ink": "#000000", "--ink-2": "#171717", "--muted": "#4d4d4d",
    "--faint": "#707070", "--accent": "#000000", "--accent-dark": "#000000",
    "--accent-wash": "rgba(0,0,0,.08)", "--line": "rgba(0,0,0,.14)",
    "--line-strong": "rgba(0,0,0,.28)", "--dark": "#eeeeee", "--cream": "#ffffff",
    "--shadow-soft": "0 18px 40px -28px rgba(0,0,0,.18)",
    "--shadow-deep": "0 40px 80px -34px rgba(0,0,0,.24)",
  },
};

export default function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();
  const [language] = useState<Language>(() => {
    const saved = localStorage.getItem("fai-language");
    return languages.some(({ code }) => code === saved) ? saved as Language : "en";
  });
  const [theme, setTheme] = useState<Theme>(() => localStorage.getItem("fai-theme") === "light" ? "light" : "dark");
  const text = copy[language];

  useLayoutEffect(() => {
    const root = document.documentElement;
    root.dataset.theme = theme;
    root.style.colorScheme = theme;
    for (const [name, value] of Object.entries(themeTokens[theme])) root.style.setProperty(name, value);
    root.style.setProperty("--logo-filter", theme === "light" ? "invert(1)" : "none");
    localStorage.setItem("fai-theme", theme);
  }, [theme]);

  useEffect(() => {
    document.documentElement.lang = language;
    localStorage.setItem("fai-language", language);
    setSiteLanguage(language);
  }, [language]);

  const navigation = routes.map((href, index) => ({ label: text.navigation[index], href }));

  return (
    <StaggeredMenu
      key={location.pathname}
      position="right"
      isFixed
      logoUrl={icon}
      colors={theme === "dark" ? ["#000000", "#000000"] : ["#ffffff", "#ffffff"]}
      menuButtonColor={theme === "dark" ? "#ffffff" : "#000000"}
      openMenuButtonColor={theme === "dark" ? "#ffffff" : "#000000"}
      accentColor={theme === "dark" ? "#ffffff" : "#000000"}
      theme={theme}
      menuLabel={text.menu}
      closeLabel={text.close}
      socialsLabel={text.socials}
      items={navigation.map(({ label, href }) => ({
        label,
        ariaLabel: `Go to ${label}`,
        link: href,
        onClick: () => navigate(href),
      }))}
      socialItems={[
        { label: "GitHub", link: "https://github.com/f-ai-labs/Struct" },
      ]}
      footerContent={
        <div className="mt-4 grid gap-4 pt-4">
          <AccountMenu variant="mobile" />
          <label className="grid gap-1.5 text-xs text-[var(--ink-2)]">
            {text.language}
            <select
              value={language}
              onChange={(event) => {
                const nextLanguage = event.target.value as Language;
                localStorage.setItem("fai-language", nextLanguage);
                window.location.reload();
              }}
              className="min-h-10 w-full rounded-md px-3 text-sm text-[var(--ink)]"
            >
              {languages.map(({ code, label }) => <option key={code} value={code}>{label}</option>)}
            </select>
          </label>
          <label className="grid gap-1.5 text-xs text-[var(--ink-2)]">
            {text.theme}
            <select
              value={theme}
              onChange={(event) => setTheme(event.target.value as Theme)}
              className="min-h-10 w-full rounded-md px-3 text-sm text-[var(--ink)]"
            >
              <option value="dark">{text.dark}</option>
              <option value="light">{text.light}</option>
            </select>
          </label>
        </div>
      }
    />
  );
}
