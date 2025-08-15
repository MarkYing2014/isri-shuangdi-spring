import type { Metadata } from "next";
import { Inter, Montserrat } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const montserrat = Montserrat({ 
  subsets: ["latin"], 
  variable: "--font-montserrat",
  display: "swap"
});

export const metadata: Metadata = {
  title: "Zhejiang ISRI Shuangdi Spring Co., LTD",
  description: "Innovation in concepts, technology, and management — guided by people-oriented principles. Supplying high-performance springs for global automotive and industrial leaders.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${montserrat.variable}`} suppressHydrationWarning>
      <body className="bg-white text-text min-h-screen" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
