"use client";

import Link from "next/link";
import { LanguageSwitch } from "@/components/LanguageSwitch";
import { LoginForm } from "@/components/LoginForm";
import { useLocale } from "@/components/LocaleProvider";

export default function LoginPage() {
  const { dict } = useLocale();

  return (
    <div className="flex min-h-full flex-col">
      <header className="border-b border-line/80 bg-paper/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4 md:px-8">
          <Link
            href="/"
            className="font-display text-sm font-bold tracking-[0.22em] text-ink"
          >
            {dict.brand.name}
          </Link>
          <div className="flex items-center gap-5 text-sm text-muted">
            <Link href="/register" className="hover:text-ink">
              {dict.loginPage.goRegister}
            </Link>
            <LanguageSwitch />
          </div>
        </div>
      </header>

      <main className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center px-6 py-16">
        <p className="text-xs tracking-[0.22em] text-muted uppercase">{dict.brand.name}</p>
        <h1 className="mt-3 font-display text-4xl font-semibold tracking-tight">
          {dict.loginPage.title}
        </h1>
        <p className="mt-4 text-sm leading-7 text-muted">{dict.loginPage.desc}</p>
        <div className="mt-10">
          <LoginForm />
        </div>
      </main>
    </div>
  );
}
