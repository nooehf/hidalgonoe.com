import type { Metadata } from "next";
import React from "react";

export const metadata: Metadata = {
  title: "Contacto | Noé Hidalgo",
  description:
    "Contacto profesional con Noé Hidalgo para oportunidades en operaciones y negocio, inversores o empresas interesadas en Deskly.",
  alternates: {
    canonical: "/contacto",
  },
  openGraph: {
    title: "Contacto | Noé Hidalgo",
    description:
      "Contacto profesional con Noé Hidalgo para oportunidades en operaciones y negocio, inversores o empresas interesadas en Deskly.",
    url: "https://www.hidalgonoe.com/contacto",
  },
};

export default function ContactoLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
