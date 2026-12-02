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
    <html lang="en" suppressHydrationWarning className={`${caladea.variable} ${carlito.variable}`}>
      <head>
        {/* Without Cambria installed, Caladea is ~1.8% of an em narrower per letter; widen it so lines break where the deck's do. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `try{var c=document.createElement("canvas").getContext("2d"),t="The climb starts at base camp";c.font="40px monospace";var m=c.measureText(t).width;c.font="40px Cambria, monospace";if(c.measureText(t).width===m)document.documentElement.classList.add("no-cambria")}catch(e){}`,
          }}
        />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}
