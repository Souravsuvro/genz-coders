import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "GENZ CODERS",
  description: "Block-coding lessons for kids aged 6–12. Monthly club paid by bKash, Nagad, or Eastern Bank.",
  themeColor: "#0F6E6A",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
