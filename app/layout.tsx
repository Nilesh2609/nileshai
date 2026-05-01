import type { Metadata, Viewport } from "next";
import { Analytics } from "@vercel/analytics/next";
import { DM_Sans, Instrument_Serif, Share_Tech_Mono, VT323 } from "next/font/google";
import { IntroLoadingGate } from "./components/IntroLoadingGate";
import "./globals.css";

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
});

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-instrument-serif",
});

const shareTechMono = Share_Tech_Mono({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-share-tech-mono",
});

const vt323 = VT323({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-vt323",
});

const themeInitScript = `
try {
  var t = localStorage.getItem('theme');
  document.documentElement.setAttribute('data-theme', t === 'calm' ? 'calm' : 'default');
} catch (e) {
  document.documentElement.setAttribute('data-theme', 'default');
}
`;

export const metadata: Metadata = {
  title: "Nilesh's AI",
  description: "Ask me about my work and background",
  icons: {
    icon: "/nilesh-ai-icon.png",
    shortcut: "/nilesh-ai-icon.png",
    apple: "/nilesh-ai-icon.png",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const fontVars = `${dmSans.variable} ${instrumentSerif.variable} ${shareTechMono.variable} ${vt323.variable}`;

  return (
    <html lang="en" className={`h-full antialiased ${fontVars}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="m-0 h-dvh w-dvw overflow-hidden">
        <IntroLoadingGate>{children}</IntroLoadingGate>
        <Analytics />
      </body>
    </html>
  );
}
