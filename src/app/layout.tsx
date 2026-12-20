import type { Metadata } from "next";
import { Fraunces, Noto_Sans_Devanagari, Nunito_Sans } from "next/font/google";
import { Providers } from "@/components/Providers";
import { TogetherWinApp } from "@/components/TogetherWinApp";
import "./globals.css";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
});

const nunito = Nunito_Sans({
  variable: "--font-nunito",
  subsets: ["latin"],
});

const notoDevanagari = Noto_Sans_Devanagari({
  variable: "--font-devanagari",
  subsets: ["devanagari"],
  weight: ["400", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "TogetherWin — Small daily health wins, together",
  description:
    "A warm, honor-system daily challenge app for families and friends. One shared healthy habit each day, reset at 9:00 AM IST.",
  applicationName: "TogetherWin",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${nunito.variable} ${notoDevanagari.variable} h-full antialiased`}
    >
      <body className="min-h-full">
        <Providers>
          <TogetherWinApp />
          {children}
        </Providers>
      </body>
    </html>
  );
}
