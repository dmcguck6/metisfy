import type { Metadata } from "next";
import { Bricolage_Grotesque, DM_Sans, Playfair_Display } from "next/font/google";
import "./globals.css";
import Providers from "./providers";
import { ChatProvider } from "./components/ChatContext";
import MetisfyChat from "./components/MetisfyChat";
import FloatingChatButton from "./components/FloatingChatButton";
import EmailCapturePopup from "./components/EmailCapturePopup";
import MobileBottomNav from "./components/MobileBottomNav";
import GlobalSearch from "./components/GlobalSearch";
import ScrollProgress from "./components/ScrollProgress";
import ScrollReveal from "./components/ScrollReveal";
import MobileStickyBar from "./components/MobileStickyBar";
import ExitIntentModal from "./components/ExitIntentModal";

const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
  display: "swap",
});

const dmSans = DM_Sans({
  variable: "--font-dm",
  subsets: ["latin"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Metisfy — Your 24/7 AI Leadership Advisor",
  description:
    "Clear, practical leadership guidance when you need it. Metisfy combines 30+ years of leadership experience with AI to support clearer thinking and better decisions.",
  manifest: "/manifest.json",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "Metisfy",
  },
  other: {
    "mobile-web-app-capable": "yes",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${bricolage.variable} ${dmSans.variable} ${playfair.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col pb-16 lg:pb-0" style={{ fontFamily: "var(--font-dm), sans-serif" }}>
        <Providers>
          <ChatProvider>
            <ScrollProgress />
            <ScrollReveal />
            {children}
            <MetisfyChat />
            <FloatingChatButton />
            <EmailCapturePopup />
            <MobileBottomNav />
            <GlobalSearch />
            <MobileStickyBar />
            <ExitIntentModal />
          </ChatProvider>
        </Providers>
      </body>
    </html>
  );
}
