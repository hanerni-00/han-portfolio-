import type { Metadata } from "next";
import { cookies } from "next/headers";
import { Noto_Sans_SC, Syne } from "next/font/google";
import { LocaleProvider } from "@/components/LocaleProvider";
import { defaultLocale, isLocale, localeToHtmlLang, LOCALE_COOKIE } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import "./globals.css";

const body = Noto_Sans_SC({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

const display = Syne({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
});

export async function generateMetadata(): Promise<Metadata> {
  const cookieStore = await cookies();
  const raw = cookieStore.get(LOCALE_COOKIE)?.value;
  const locale = isLocale(raw) ? raw : defaultLocale;
  const dict = getDictionary(locale);

  return {
    title: `${dict.brand.name} · ${dict.meta.titleSuffix}`,
    description: dict.meta.description,
  };
}

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const cookieStore = await cookies();
  const raw = cookieStore.get(LOCALE_COOKIE)?.value;
  const locale = isLocale(raw) ? raw : defaultLocale;

  return (
    <html
      lang={localeToHtmlLang(locale)}
      className={`${body.variable} ${display.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-paper font-sans text-ink">
        <LocaleProvider initialLocale={locale}>{children}</LocaleProvider>
      </body>
    </html>
  );
}
