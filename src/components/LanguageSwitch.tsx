"use client";

import { useLocale } from "@/components/LocaleProvider";
import type { Locale } from "@/i18n/config";

type Tone = "default" | "inverse";

export function LanguageSwitch({ tone = "default" }: { tone?: Tone }) {
  const { locale, setLocale, dict } = useLocale();
  const active = tone === "inverse" ? "text-hero-ink" : "text-ink";
  const idle =
    tone === "inverse"
      ? "text-hero-muted transition-colors hover:text-hero-ink"
      : "text-muted transition-colors hover:text-ink";
  const divider = tone === "inverse" ? "text-hero-muted/50" : "text-line";

  function select(next: Locale) {
    if (next !== locale) {
      setLocale(next);
    }
  }

  return (
    <div
      className="flex items-center gap-1 text-sm"
      role="group"
      aria-label={dict.lang.switchAria}
    >
      <button
        type="button"
        onClick={() => select("zh")}
        className={locale === "zh" ? active : idle}
        aria-pressed={locale === "zh"}
      >
        {dict.lang.zh}
      </button>
      <span className={divider} aria-hidden>
        /
      </span>
      <button
        type="button"
        onClick={() => select("en")}
        className={locale === "en" ? active : idle}
        aria-pressed={locale === "en"}
      >
        {dict.lang.en}
      </button>
    </div>
  );
}
