import type { Metadata } from "next";
import { Figtree, Fraunces } from "next/font/google";
import "./globals.css";

/* The deck's type, as in the group's PDF: Fraunces for headings, Figtree for everything else. */
const fraunces = Fraunces({ variable: "--font-fraunces", style: ["normal", "italic"], axes: ["opsz", "WONK"], subsets: ["latin"] });
const figtree = Figtree({ variable: "--font-figtree", style: ["normal", "italic"], subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Banking on good data · Group G",
  description: "Concept mockups for MariBank hyperpersonalisation: clean data vs dirty data, with a data quality gate. ACCT673 group project.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning className={`${fraunces.variable} ${figtree.variable}`}>
      <body className="antialiased">{children}</body>
    </html>
  );
}
