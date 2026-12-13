import type { Metadata } from "next";
import { Playfair_Display, Noto_Serif, Raleway } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "700", "900"],
  variable: "--font-playfair",
});
const notoSerif = Noto_Serif({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-noto-serif",
});
const raleway = Raleway({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "900"],
  variable: "--font-raleway",
});

export const metadata: Metadata = {
  title: "Restaura – Hot And Spicy Specialty Of Foods",
  description: "Restaura restaurant landing page",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body
        className={`${playfair.variable} ${notoSerif.variable} ${raleway.variable} bg-[#f1f1f1] font-[family-name:var(--font-raleway)] text-[#555] antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
