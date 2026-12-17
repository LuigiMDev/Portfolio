import type { Metadata } from "next";
import { DM_Sans } from "next/font/google";
import "./globals.css";
import { ToastContainer } from "react-toastify";
import 'react-toastify/dist/ReactToastify.css';

const dmSans = DM_Sans({subsets: ["latin"]})

const baseURL = process.env.NEXT_PUBLIC_BASE_URL || "https://localhost:3000"

export const metadata: Metadata = {
  title: "Portfólio - Luigi Matheus",
  description:
    "Explore os projetos, habilidades e experiências de Luigi Matheus — desenvolvedor Full Stack com 2 anos de experiência em Next.js, React, TypeScript, Node.js, PostgreSQL e Google Cloud.",
  keywords: [
    "Luigi Matheus",
    "Desenvolvedor Fullstack",
    "Portfólio",
    "React",
    "Next.js",
    "Node.js",
    "TypeScript",
    "Desenvolvedor Web",
    "Frontend",
    "Backend",
    "PostgreSQL",
    "Google Cloud",
    "Programador"
  ],
  authors: [{ name: "Luigi Matheus", url: baseURL }],
  creator: "Luigi Matheus",
  metadataBase: new URL(baseURL),
  openGraph: {
    title: "Portfólio - Luigi Matheus",
    description:
      "Veja os projetos, a experiência e as habilidades de Luigi Matheus, desenvolvedor Full Stack com 2 anos de experiência.",
    url: "https://luigimdev.vercel.app",
    siteName: "Portfólio Luigi Matheus",
    images: [
      {
        url: `${baseURL}/og-image.png`,
        width: 1200,
        height: 630,
        alt: "Imagem de capa do portfólio de Luigi Matheus"
      }
    ],
    locale: "pt_BR",
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: "Portfólio - Luigi Matheus",
    description:
      "Desenvolvedor Full Stack: Next.js, React, Node.js, PostgreSQL e Google Cloud. Veja meus projetos e entre em contato!",
    images: [`${baseURL}/og-image.png`],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    }
  },
  category: "technology",
};



export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-br">
      <body
        className={`${dmSans.className} antialiased`}
      >
        <ToastContainer position="bottom-right" pauseOnHover theme="dark" />
        {children}
      </body>
    </html>
  );
}
