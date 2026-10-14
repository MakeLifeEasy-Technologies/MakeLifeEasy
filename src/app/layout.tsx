import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { AuthDemoProvider } from "./components/auth-demo-provider";
import BackToTop from "./components/back-to-top";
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
  title: "MakeLifeEasy Technologies India Private Limited — Product Store TN",
  description:
    "Discover MakeLifeEasy’s Product Store TN concept: a city-led way to find regional vendors, explore products, and take part in a local community.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <AuthDemoProvider>
          {children}
          <BackToTop />
        </AuthDemoProvider>
      </body>
    </html>
  );
}
