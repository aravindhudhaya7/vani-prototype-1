import type { Metadata } from "next";
import { Overpass } from "next/font/google";
import "bootstrap/dist/css/bootstrap.min.css";
import "./globals.css";
import BootstrapClient from "@/components/BootstrapClient";

const overpass = Overpass({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  style: ["normal", "italic"],
  variable: "--font-overpass",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Vani Vidyalaya | Senior Secondary & Junior College — Chennai",
  description:
    "Vani Vidyalaya Senior Secondary & Junior College, West K.K. Nagar, Chennai. A unit of Meenakshi Group of Institutions. Affiliated to CBSE, New Delhi (No. 1930186). Pre-KG to Grade XII.",
  icons: {
    icon: "/assets/logos/favicon.webp",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={overpass.variable}>
      <body className={overpass.className}>
        <BootstrapClient />
        {children}
      </body>
    </html>
  );
}
