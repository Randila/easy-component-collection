import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";
import { SanityLive } from "./cms/lib/sanity/live";

const poppins = Poppins({
  variable: "--font-poppins",
  weight: ["100","200","300","400","500","600","700","800"]
})

export const metadata: Metadata = {
  title: "Easy Component Collection",
  description: "Contains custom NextJS components for reuse",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${poppins.variable} antialiased`}
      >
        {children}
        <SanityLive/>
      </body>
    </html>
  );
}
