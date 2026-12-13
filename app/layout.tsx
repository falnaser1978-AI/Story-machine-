import type { Metadata, Viewport } from "next";
import { Baloo_Bhaijaan_2 } from "next/font/google";
import "./globals.css";

const baloo = Baloo_Bhaijaan_2({
  subsets: ["latin", "arabic"],
  weight: ["500", "700", "800"],
  display: "swap",
  variable: "--font-baloo",
});

export const metadata: Metadata = {
  title: "Story Machine",
  description:
    "Choose-your-path stories for kids from old Kuwait, in English and Arabic: a bedtime story, a kid-friendly spooky tale in five sentences, and a friends adventure on Gergee'an night, starring Bu Darya, a funny-faced pink sea creature.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0b2230",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={baloo.variable}>
      <body>{children}</body>
    </html>
  );
}
