import type { Metadata } from "next";
import { Halant } from "next/font/google";
import { Inter } from "next/font/google";
import "./globals.css";
import "@/lib/gsap-setup";
import { ServiceWrapper } from "@/components/ServiceWrapper";
import Tag from "@/tag/Tag";
import { getVisualEditScript } from "@/utils/visual-edit-script";
import { Nunito } from "next/font/google";



export const metadata: Metadata = {
  title: 'Classique Looks By Soumya - Best Beauty Parlour in Shalimar Bagh, Delhi',
  description: 'Classique Looks By Soumya offers the best bridal makeup, hair salon services, and nail art in Shalimar Bagh, Delhi. Book your premium beauty experience today.',
  keywords: ["Best Beauty Parlour in Shalimar Bagh, Best Bridal Makeup Artist in Delhi, Hair Salon in Shalimar Bagh, Nail Art Salon Delhi"],
  openGraph: {
    "title": "Classique Looks By Soumya",
    "description": "Premium beauty and bridal studio in Delhi.",
    "type": "website"
  },
};

const nunito = Nunito({
  variable: "--font-nunito",
  subsets: ["latin"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <ServiceWrapper>
        <body className={`${nunito.variable} antialiased`}>
          <Tag />
          {children}
          <script
              dangerouslySetInnerHTML={{
                  __html: `${getVisualEditScript()}`
              }}
          />
        </body>
      </ServiceWrapper>
    </html>
  );
}
