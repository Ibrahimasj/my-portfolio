import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Caveat, JetBrains_Mono } from "next/font/google";
import MotionProvider from "@/components/MotionProvider";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const caveat = Caveat({
  variable: "--font-signature",
  subsets: ["latin"],
  weight: ["400", "600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono-zine",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

export const metadata: Metadata = {
  title: "Ibrahim Ahsan Suryajati — Front-End Developer & UI/UX Designer",
  description:
    "Portfolio of Ibrahim Ahsan Suryajati, Software Engineering student at Politeknik Negeri Lampung focusing on Front-End Development, UI/UX Design, and interactive web architecture.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`${plusJakartaSans.variable} ${caveat.variable} ${jetbrainsMono.variable} h-full antialiased scroll-smooth`}
    >
      <body className="min-h-full flex flex-col bg-[#FAF9F6] text-[#18181B] selection:bg-[#BEF264] selection:text-[#1E1B4B] font-sans">
        {/* Subtle tactile cream paper grain texture */}
        <div
          aria-hidden="true"
          className="paper-grain pointer-events-none fixed inset-0 z-[60]"
        />
        <MotionProvider>
          <div className="relative z-10 flex min-h-full flex-col">
            {children}
          </div>
        </MotionProvider>
      </body>
    </html>
  );
}
