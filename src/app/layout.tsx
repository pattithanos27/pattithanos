import type { Metadata } from "next";
import type { ReactNode } from "react";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Patti Thanos | Technology Leadership & AI Transformation",
    template: "%s | Patti Thanos",
  },
  description:
    "Technology leadership, enterprise application delivery, AI transformation, and community service.",
  openGraph: {
    title: "Patti Thanos | Technology Leadership & AI Transformation",
    description:
      "Turning ideas into solutions. Turning solutions into impact.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary",
    title: "Patti Thanos | Technology Leadership & AI Transformation",
    description:
      "Turning ideas into solutions. Turning solutions into impact.",
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body>
        <div className="site-shell">
          <SiteHeader />
          {children}
          <SiteFooter />
        </div>
      </body>
    </html>
  );
}
