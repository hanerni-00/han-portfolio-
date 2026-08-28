"use client";

import { LanguageSwitch } from "@/components/LanguageSwitch";
import { useLocale } from "@/components/LocaleProvider";
import Link from "next/link";
import { useEffect, useState } from "react";

export function Header() {
  const { dict } = useLocale();
  const [solid, setSolid] = useState(false);

  useEffect(() => {
    function onScroll() {
      setSolid(window.scrollY > 48);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { href: "#about", label: dict.nav.about },
    { href: "#work", label: dict.nav.work },
    { href: "#experience", label: dict.nav.experience },
    { href: "#collaborate", label: dict.nav.collaborate },
    { href: "#contact", label: dict.nav.contact },
  ];

  const tone = solid ? "default" : "inverse";
  const linkClass = solid
    ? "transition-colors hover:text-ink"
    : "transition-colors hover:text-hero-ink";

  return (
    <header
      className={
        solid
          ? "fixed inset-x-0 top-0 z-30 border-b border-line/70 bg-paper/90 text-muted backdrop-blur-md transition-colors"
          : "fixed inset-x-0 top-0 z-30 border-b border-transparent bg-transparent text-hero-muted transition-colors"
      }
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-4 md:px-8">
        <a
          href="#top"
          className={
            solid
              ? "font-display text-sm font-bold tracking-[0.22em] text-ink"
              : "font-display text-sm font-bold tracking-[0.22em] text-hero-ink"
          }
        >
          {dict.brand.name}
        </a>
        <nav
          className="flex flex-wrap items-center justify-end gap-x-5 gap-y-2 text-sm"
          aria-label={dict.nav.aria}
        >
          {links.map((link) => (
            <a key={link.href} href={link.href} className={linkClass}>
              {link.label}
            </a>
          ))}
          <Link href="/login" className={linkClass}>
            {dict.nav.login}
          </Link>
          <LanguageSwitch tone={tone} />
        </nav>
      </div>
    </header>
  );
}
