import type { Metadata } from "next";
import { Geist, Geist_Mono, Space_Grotesk } from "next/font/google";
import { notFound } from "next/navigation";
import { Footer } from "@/components/Footer";
import { Nav } from "@/components/Nav";
import { isLocale, LOCALES, type Locale } from "@/i18n";
import "../globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});
const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
});

// Every language is prerendered; validating instant navigation here only produces noise when
// an unknown language (e.g. /fr) correctly answers 404.
export const instant = false;

export function generateStaticParams() {
  return LOCALES.map((lang) => ({ lang }));
}

const META: Record<Locale, Metadata> = {
  es: {
    title: {
      default:
        "Paula Ferreyra · Ingeniería en Sistemas y desarrollo Full Stack",
      template: "%s · Paula Ferreyra",
    },
    description:
      "Portfolio de Paula Ferreyra: diseño y construcción de sistemas de punta a punta con React, Next.js, Python, FastAPI y PostgreSQL.",
  },
  en: {
    title: {
      default:
        "Paula Ferreyra · Systems engineering and full stack development",
      template: "%s · Paula Ferreyra",
    },
    description:
      "Paula Ferreyra's portfolio: designing and building systems end to end with React, Next.js, Python, FastAPI and PostgreSQL.",
  },
};

export async function generateMetadata({
  params,
}: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  return isLocale(lang) ? META[lang] : {};
}

export default async function RootLayout({
  children,
  params,
}: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  return (
    <html
      lang={lang}
      className={`${geistSans.variable} ${geistMono.variable} ${spaceGrotesk.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-bg text-fg">
        <Nav lang={lang} />
        {children}
        <Footer lang={lang} />
      </body>
    </html>
  );
}
