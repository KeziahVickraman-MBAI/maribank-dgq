import type { Metadata } from "next";
import { Caladea, Carlito } from "next/font/google";
import "./globals.css";

const caladea = Caladea({ variable: "--font-caladea", weight: ["400", "700"], style: ["normal", "italic"], subsets: ["latin"] });
const carlito = Carlito({ variable: "--font-carlito", weight: ["400", "700"], style: ["normal", "italic"], subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Banking on good data · Group G",
  description: "Concept mockups for MariBank hyperpersonalisation: clean data vs dirty data, with a data quality gate. ACCT673 group project.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${caladea.variable} ${carlito.variable}`}>
      <body className="antialiased">{children}</body>
    </html>
  );
}
