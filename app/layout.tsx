import type { Metadata } from "next";
import { Inria_Serif, Inter } from "next/font/google";
import { name } from "@/lib/site";
import "./globals.css";

const sans = Inter({ subsets: ["latin"], variable: "--sans" });
const serif = Inria_Serif({
  subsets: ["latin"],
  weight: "700",
  style: ["normal", "italic"],
  variable: "--serif",
});

export const metadata: Metadata = {
  title: { default: `${name} | Security and app development`, template: `%s | ${name}` },
  description:
    "Priyansi Mishra is a final-year engineering student in Bhubaneswar working in penetration testing, memory forensics, and web and mobile development.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${sans.variable} ${serif.variable}`}>
      <body>{children}</body>
    </html>
  );
}
