import type { Metadata } from "next";
import { IntroLoadingGate } from "./components/IntroLoadingGate";
import "./globals.css";

export const metadata: Metadata = {
  title: "Personal AI",
  description: "Ask me about my work and background",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Share+Tech+Mono&family=VT323&display=swap" rel="stylesheet" />
      </head>
      <body className="m-0 h-dvh w-dvw overflow-hidden bg-black">
        <IntroLoadingGate>{children}</IntroLoadingGate>
      </body>
    </html>
  );
}
