"use client";
import { Children, cloneElement, createContext, isValidElement, useContext, useEffect, useState, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import { marathi } from "@/lib/i18n-mr";
import { hindi } from "@/lib/i18n-hi";
type Locale = "en" | "mr" | "hi";
const LanguageContext = createContext({ locale: "en" as Locale, change: (_locale: Locale) => {}, t: (text: string) => text });
export function useLanguage() { return useContext(LanguageContext); }
export function LanguageProvider({ children }: { children: ReactNode }) {
  const [locale, setLocale] = useState<Locale>("en");
  const pathname = usePathname();
  useEffect(() => {
    const query = new URLSearchParams(location.search).get("lang");
    let stored = "en";
    try { stored = localStorage.getItem("hospital-language") ?? "en"; } catch {}
    const selected = query === "mr" || query === "en" || query === "hi" ? query : stored === "mr" || stored === "hi" ? stored : "en";
    setLocale(selected);
    if (query === "en" || query === "mr" || query === "hi") {
      try { localStorage.setItem("hospital-language", selected); } catch {}
    }
  }, [pathname]);
  useEffect(() => { document.documentElement.lang = locale; }, [locale]);
  function change(value: Locale) {
    setLocale(value);
    try { localStorage.setItem("hospital-language", value); } catch {}
    const url = new URL(location.href); url.searchParams.set("lang", value);
    history.replaceState(history.state, "", url);
  }
  const t = (text: string) => {
    if (locale === "en") return text;
    const translated = (locale === "hi" ? hindi : marathi)[text.replace(/\s+/g, " ").trim()];
    if (!translated) return text;
    return (text.match(/^\s*/)?.[0] ?? "") + translated + (text.match(/\s*$/)?.[0] ?? "");
  };
  return <LanguageContext.Provider value={{ locale, change, t }}>{children}</LanguageContext.Provider>;
}
export function LanguageSwitch() {
  const { locale, change, t } = useLanguage();
  return <div className="language-switch" aria-label={t("Choose language")}><button lang="en" aria-pressed={locale === "en"} onClick={() => change("en")}>EN</button><button lang="hi" aria-pressed={locale === "hi"} onClick={() => change("hi")}>हिंदी</button><button lang="mr" aria-pressed={locale === "mr"} onClick={() => change("mr")}>मराठी</button></div>;
}
export function LocalizedContent({ children }: { children: ReactNode }) {
  const { t } = useLanguage();
  type LocalizableProps = { children?: ReactNode; alt?: string; title?: string; "aria-label"?: string };
  function translate(nodes: ReactNode): ReactNode {
    return Children.map(nodes, node => {
      if (typeof node === "string") return t(node);
      if (!isValidElement<LocalizableProps>(node)) return node;
      const attributes: Partial<LocalizableProps> = {};
      for (const attribute of ["alt", "title", "aria-label"] as const) {
        const value = node.props[attribute];
        if (typeof value === "string" && value) attributes[attribute] = t(value);
      }
      // Clone the rendered markup, including Link children; React renders components.
      return cloneElement(node, attributes, translate(node.props.children));
    });
  }
  return <>{translate(children)}</>;
}
