  import type { Metadata } from "next";
  import {
    Inria_Serif,
    Inter,
    Kadwa,
    Inknut_Antiqua,
    Jacques_Francois,
    Inria_Sans,
  } from "next/font/google";
  //  Javanese_Text     ---------- Not Found text -----------
  import "./globals.css";
import WhatsAppButton from "@/components/common/WhatsAppButton";

  const inter = Inter({
    variable: "--font-inter",
    weight: ["300", "400", "500", "600", "700"],
    subsets: ["latin"],
  });

  const inria_serif = Inria_Serif({
    variable: "--font-inria-serif",
    weight: ["400", "700"],
    subsets: ["latin"],
  });

  const kadwa = Kadwa({
    subsets: ["latin"],
    weight: ["400"],
    variable: "--font-kadwa",
  });

  const inknutAntiqua = Inknut_Antiqua({
    subsets: ["latin"],
    weight: ["400"],
    variable: "--font-inknut",
  });

  const jacquesFrancois = Jacques_Francois({
    subsets: ["latin"],
    weight: ["400"],
    variable: "--font-jacques",
  });

  const inriaSans = Inria_Sans({
    subsets: ["latin"],
    weight: ["700"],
    variable: "--font-inria-sans",
  });

  // export const javanese_text = Javanese_Text({
  //   variable: "--font-inria-sans",
  //   subsets: ["latin"],
  //   weight: ["400"],
  // });   ---------- Not Found text -----------


  export default function RootLayout({
    children,
  }: Readonly<{
    children: React.ReactNode;
  }>) {
    return (
      <html
        lang="en"
        className={`${inter.variable} ${inria_serif.variable} ${kadwa.variable} ${inknutAntiqua.variable} ${jacquesFrancois.variable} ${inriaSans.variable} h-full antialiased`}
      >
        <title>House of Catering</title>
        <body className="bg-[#FFF5E6]">
          {children}
          <WhatsAppButton />
          </body>
      </html>
    );
  }
