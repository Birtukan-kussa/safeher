import type { Metadata } from "next";
import { MobileBottomNav } from "@/components/layout/MobileBottomNav";
import { SafetyBanner } from "@/components/layout/SafetyBanner";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { LanguageProvider } from "@/lib/i18n";
import "./globals.css";

export const metadata: Metadata = {
  title: "SafeHer — Learn. Recognise. Prevent.",
  description:
    "A multilingual, mobile-first platform for preventing gender-based violence (GBV) and raising awareness in Ethiopia.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="flex min-h-screen flex-col antialiased">
        <LanguageProvider>
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-2 focus:z-50 focus:rounded-md focus:bg-teal-800 focus:px-3 focus:py-2 focus:text-sm focus:text-white"
          >
            Skip to main content
          </a>
          <SafetyBanner />
          <SiteHeader />
          <main
            id="main-content"
            className="mx-auto w-full max-w-5xl flex-1 px-4 pt-5 pb-24 md:py-8"
          >
            {children}
          </main>
          <footer className="hidden border-t border-stone-200 bg-white px-4 py-4 text-xs text-stone-600 md:block">
            <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-2">
              <p>SafeHer — Prevention &amp; education platform (EN / አማርኛ / Afaan Oromo)</p>
              <p>No learner account required. Anonymous does not mean untraceable.</p>
            </div>
          </footer>
          <MobileBottomNav />
        </LanguageProvider>
      </body>
    </html>
  );
}
