import type { Metadata } from "next";
import "./globals.css";
import "./home-games.css";

export const metadata: Metadata = {
  title: "GENZ CODERS",
  description: "Block-coding lessons for kids aged 6–12. Free creative games and meadow lessons. Monthly club via bKash, Nagad, or Eastern Bank.",
  themeColor: "#0F6E6A",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
