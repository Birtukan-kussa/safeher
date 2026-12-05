import type { Metadata } from "next";
import { MobileBottomNav } from "@/components/layout/MobileBottomNav";
import { SafetyBanner } from "@/components/layout/SafetyBanner";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { LanguageProvider } from "@/lib/i18n";
import { ThemeProvider } from "@/lib/theme/ThemeContext";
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
    <html lang="en" suppressHydrationWarning>
      <body className="flex min-h-screen flex-col antialiased">
        <ThemeProvider>
          <LanguageProvider>
            <a
              href="#main-content"
              className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-2 focus:z-50 focus:rounded-md focus:bg-[var(--sh-primary)] focus:px-3 focus:py-2 focus:text-sm focus:text-[var(--sh-button-text)]"
            >
              Skip to main content
            </a>
            <SiteHeader />
            <main
              id="main-content"
              className="mx-auto w-full max-w-7xl flex-1 px-4 pt-6 pb-28 sm:px-6 md:py-10 lg:px-8"
            >
              {children}
            </main>
            <footer className="border-t border-[var(--sh-border)] bg-[var(--sh-card)] px-4 pt-5 pb-24 text-xs text-[var(--sh-body)] sm:px-6 md:py-5 lg:px-8">
              <div className="mx-auto flex max-w-7xl flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                <SafetyBanner />
                <p>No learner account required. Anonymous does not mean untraceable.</p>
              </div>
            </footer>
            <MobileBottomNav />
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
