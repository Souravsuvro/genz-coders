import type { Metadata } from "next";
import { Nunito, Fredoka } from "next/font/google";
import "./globals.css";

const nunito = Nunito({
  variable: "--font-nunito",
  subsets: ["latin"],
  weight: ["400", "600", "700", "800"],
});

const fredoka = Fredoka({
  variable: "--font-fredoka",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "GENZ CODERS – Learn Coding the Fun Way",
  description:
    "A colorful, game-like coding platform for kids aged 6–12. Learn to code through adventures, challenges, and block coding!",
  keywords: ["coding for kids", "learn coding", "block coding", "kids programming", "GENZ CODERS"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${nunito.variable} ${fredoka.variable} font-sans antialiased bg-sky-50 text-slate-800`}
      >
        {children}
      </body>
    </html>
  );
}
