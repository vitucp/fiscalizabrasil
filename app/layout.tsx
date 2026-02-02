import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
    subsets: ["latin"],
    display: 'swap',
    variable: '--font-inter',
});

export const metadata: Metadata = {
    title: "FiscalizaBrasil - Transparência Parlamentar",
    description: "Acompanhe deputados federais com dados oficiais da Câmara dos Deputados. Transparência e cidadania em primeiro lugar.",
    keywords: ["deputados", "câmara", "brasil", "transparência", "parlamento", "política"],
    authors: [{ name: "FiscalizaBrasil" }],
    openGraph: {
        title: "FiscalizaBrasil - Transparência Parlamentar",
        description: "Acompanhe deputados federais com dados oficiais da Câmara dos Deputados",
        type: "website",
    },
};

import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="pt-BR" className={inter.variable}>
            <body className="font-sans">
                <Navbar />
                {children}
                <Footer />
            </body>
        </html>
    );
}
