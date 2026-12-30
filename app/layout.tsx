import type { Metadata } from "next";
import { Jost, Source_Sans_3 } from "next/font/google";
import "./globals.css";
import { getClinicSchema } from "@/data/site";
import { ScrollProgressBar } from "@/components/ScrollProgressBar";

const jost = Jost({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jost",
  display: "swap",
});

const sourceSans3 = Source_Sans_3({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-source-sans",
  display: "swap",
});

const pageTitle = "Skinhaus Stockport | Facials, Laser Hair Removal & Massage";

export const metadata: Metadata = {
  title: pageTitle,
  description:
    "Facials, laser hair removal, body treatments and massage under one roof at Skinhaus Stockport, with a nurse prescriber on the team.",
  openGraph: {
    title: pageTitle,
    description:
      "Facials, laser hair removal, body treatments and massage under one roof in Stockport.",
    locale: "en_GB",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const clinicSchema = getClinicSchema();

  return (
    <html
      lang="en-GB"
      className={`${jost.variable} ${sourceSans3.variable}`}
    >
      <body className="min-h-screen bg-white text-olive antialiased pb-16 md:pb-0">
        <ScrollProgressBar />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(clinicSchema),
          }}
        />
        {children}
      </body>
    </html>
  );
}
