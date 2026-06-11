import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["200", "300", "400", "500", "600", "700", "800"],
  variable: "--font-plus-jakarta",
});

export const metadata: Metadata = {
  title: "Telco LTD | Leading Cabling Contractor and Technology Integrator",
  description:
    "Telco LTD is a leading cabling contractor and technology integrator. We consult, design, and install technology solutions for businesses across Texas.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <>
      <Navbar />
      <html lang="en" className={plusJakartaSans.variable}>
        <body className="min-h-screen antialiased">{children}</body>
      </html>
      <Footer />
    </>
  );
}
