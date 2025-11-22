import type { Metadata } from "next";
import { Bodoni_Moda, DM_Sans } from "next/font/google";
import "./globals.css";

// Elegant Serif for Headings
const bodoni = Bodoni_Moda({ 
  subsets: ["latin"], 
  variable: '--font-bodoni',
  weight: ['400', '500', '700'],
  display: 'swap',
});

// Clean Sans for Body text
const dmSans = DM_Sans({ 
  subsets: ["latin"], 
  variable: '--font-dm',
  weight: ['400', '500', '700'],
  display: 'swap',
});

export const metadata: Metadata = {
  title: "FUSION | Minimalist Luxury",
  description: "Step into style.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${bodoni.variable} ${dmSans.variable} font-sans antialiased bg-white text-gray-950`}>
        {children}
      </body>
    </html>
  );
}