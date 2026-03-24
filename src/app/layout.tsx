import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import SplashCursor from "@/components/SplashCursor";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";

export const metadata: Metadata = {
  title: "Portal Publicidade",
  description: "Mais de 50 anos aprendendo a construir o futuro. Especialistas em todo tipo de negócio.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body className="bg-background text-foreground relative">
        <SplashCursor />
        <div className="flex flex-col min-h-screen">
          <Header />
          <main className="flex-1 pt-20">
            {children}
          </main>
          <Footer />
          <FloatingWhatsApp />
        </div>
      </body>
    </html>
  );
}

