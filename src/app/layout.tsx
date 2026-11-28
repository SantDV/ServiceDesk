import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "ServiceDesk | Soporte Técnico, Reparación de PC y Venta de Hardware",
  description:
    "¿Tu PC o laptop falla o está lenta? Nosotros la dejamos como nueva. Reparación de hardware y software, mantenimiento preventivo, limpieza profunda, formateos, retiro a domicilio y venta de insumos nuevos y usados en Tucumán.",
  keywords: [
    "ServiceDesk",
    "reparación de computadoras",
    "soporte técnico PC",
    "limpieza de notebook",
    "formateo Windows",
    "retiro a domicilio PC Tucumán",
    "hardware usado y nuevo",
    "Tucumán",
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <body
        className={`${jakarta.className} bg-[#F8FAFC] text-[#0F172A] antialiased selection:bg-[#0284C7] selection:text-white`}
      >
        {children}
      </body>
    </html>
  );
}
