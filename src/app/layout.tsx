import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { AuthDemoProvider } from "./components/auth-demo-provider";
import BackToTop from "./components/back-to-top";
import SiteScrollProgress from "./components/site-scroll-progress";
import { domainBridgeProject, productStoreProject } from "./project-status";
import "./globals.css";
import "./storefront.css";
import "./kailash-cyber-theme.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "MakeLifeEasy Technologies — Product Company",
  description:
    `MakeLifeEasy Technologies is an early-stage product company. ${productStoreProject.name} is live and ${domainBridgeProject.name} is in progress; five additional projects are planned.`,
  metadataBase: new URL("https://www.makelifeeasy.co.in"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: "https://www.makelifeeasy.co.in",
    siteName: "MakeLifeEasy Technologies",
    title: "MakeLifeEasy Technologies — Product Company",
    description:
      "We build practical digital products for commerce, teams and modern businesses.",
  },
  twitter: {
    card: "summary_large_image",
    title: "MakeLifeEasy Technologies — Product Company",
    description:
      "We build practical digital products for commerce, teams and modern businesses.",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <SiteScrollProgress />
        <AuthDemoProvider>
          {children}
          <BackToTop />
        </AuthDemoProvider>
      </body>
    </html>
  );
}
