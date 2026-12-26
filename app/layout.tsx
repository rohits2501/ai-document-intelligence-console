import type { Metadata } from "next";
import { ThemeScript } from "@/theme/ThemeScript";
import { PerfHud } from "@/perf/PerfHud";
import { WebVitals } from "@/perf/WebVitals";
import "@house/tokens/theme.css";
import "@house/react/styles.css";
import "./globals.css";

const description =
  "Upload documents, monitor long-running AI extraction jobs in real time, and review structured fields in a searchable document workspace.";

export const metadata: Metadata = {
  title: "AI Document Intelligence Console",
  description,
  openGraph: {
    title: "AI Document Intelligence Console",
    description,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "AI Document Intelligence Console",
    description,
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning>
      <body>
        <ThemeScript />
        {children}
        <PerfHud />
        <WebVitals />
      </body>
    </html>
  );
}
