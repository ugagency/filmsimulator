import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import "./globals.css";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
});

export const metadata: Metadata = {
  title: "Confort Film | Simulador",
  description: "Simule insulfilme na sua janela ou vidro com IA.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR">
      <body className={`${manrope.variable} font-sans text-primary-900`}>
        <div className="mx-auto flex min-h-screen w-full max-w-[430px] flex-col bg-white shadow-xl">
          {children}
        </div>
      </body>
    </html>
  );
}
