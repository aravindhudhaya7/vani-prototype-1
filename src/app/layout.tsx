import type { Metadata } from "next";
import { Lato } from "next/font/google";
import "bootstrap/dist/css/bootstrap.min.css";
import "./globals.css";
import BootstrapClient from "@/components/BootstrapClient";

const lato = Lato({
  subsets: ["latin"],
  weight: ["300", "400", "700", "900"],
  style: ["normal", "italic"],
  variable: "--font-lato",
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
    <html lang="en" className={lato.variable}>
      <body className={lato.className}>
        <BootstrapClient />
        {children}
      </body>
    </html>
  );
}
