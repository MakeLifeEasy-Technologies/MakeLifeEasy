import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { AuthDemoProvider } from "./components/auth-demo-provider";
import BackToTop from "./components/back-to-top";
import SiteScrollProgress from "./components/site-scroll-progress";
import { domainBridgeProject, productStoreProject } from "./project-status";
import "./globals.css";
import "./storefront.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "MakeLifeEasy Technologies India Private Limited — Technology Startup Portfolio",
  description:
    `MakeLifeEasy Technologies India Private Limited is an early-stage technology startup. ${productStoreProject.name} is our first project in development, ${domainBridgeProject.name} is in prototype development, and IdeaStore is a future concept.`,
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
