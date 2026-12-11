import type { Metadata } from "next";
import React from "react";
import Container from "@/components/ui/container";
import Button from "@/components/ui/button";
import TransitionView from "@/components/ui/transition-view";
import { Check } from "lucide-react";
import OpenChatButton from "@/components/ui/open-chat-button";

export const metadata: Metadata = {
  title: "Capacidades & Enfoque | Noé Hidalgo",
  description:
    "Operaciones e implantación B2B, desarrollo de negocio outbound, posicionamiento de producto y ejecución técnica.",
  alternates: {
    canonical: "/capacidades",
  },
  openGraph: {
    title: "Capacidades & Enfoque | Noé Hidalgo",
    description:
      "Operaciones e implantación B2B, desarrollo de negocio outbound, posicionamiento de producto y ejecución técnica.",
    url: "https://www.hidalgonoe.com/capacidades",
  },
};

interface Capability {
  number: string;
  title: string;
  description: string;
  highlights: string[];
}

const capabilities: Capability[] = [
  {
    number: "01",
    title: "Operaciones e Implantación (Llave en Mano)",
    description:
      "Diseño de procesos operativos para conectar la tecnología con la realidad diaria de la empresa, reduciendo fricción y asegurando adopción real sin sobrecargar a IT.",
    highlights: [
      "Diagnóstico operativo entre oficina, compras, comercial y almacén/taller",
      "Definición de casos de uso, criterios de éxito y KPIs de impacto operativo",
      "Estandarización de operativa interna y guías de despliegue para el equipo",
      "Implantación sin migraciones traumáticas sobre el software existente",
    ],
  },
  {
    number: "02",
    title: "Desarrollo de Negocio y Operación Comercial B2B",
    description:
      "Estructuración del crecimiento comercial desde la prospección hasta el cierre, traduciendo capacidades técnicas en impacto económico y ahorro operativo medible.",
    highlights: [
      "Construcción y gestión del embudo comercial y CRM de principio a fin",
      "Campañas de outbound B2B (cold email y cold calling) a Gerencia y Dirección de IT",
      "Elaboración de propuestas técnico-económicas orientadas a ROI y control operativo",
      "Seguimiento estructurado de reuniones de diagnóstico y puesta en marcha en cliente",
    ],
  },
  {
    number: "03",
    title: "Producto, Posicionamiento y Comunicación",
    description:
      "Definición estratégica de mercado y narrativa de producto para diferenciar soluciones B2B frente a alternativas genéricas o consultoras tradicionales.",
    highlights: [
      "Definición de Cliente Ideal (ICP) y propuesta de valor competitiva",
      "Creación y dirección del sistema visual documental, dossieres y materiales B2B",
      "Producción de piezas audiovisuales de producto y estrategia de contenidos",
      "Representación en ecosistema emprendedor y entornos corporativos",
    ],
  },
  {
    number: "04",
    title: "Desarrollo Web, Integraciones & Automatización",
    description:
      "Capacidad técnica directa para prototipar, construir interfaces web modernas y conectar flujos entre herramientas empresariales, bases de datos e IA.",
    highlights: [
      "Desarrollo frontend y full-stack con Next.js, React, TypeScript y Tailwind CSS",
      "Integraciones vía API/webhooks con CRM, Google Workspace y flujos internos",
      "Diseño de interfaces limpias, accesibles y orientadas a la claridad operativa",
      "SEO técnico On-Page y optimización de rendimiento web",
    ],
  },
];

export default function Capacidades() {
  return (
    <Container className="space-y-24 md:space-y-36">
      {/* Page Header */}
      <section className="max-w-3xl pt-10 md:pt-16">
        <TransitionView delay={0.1} yOffset={15}>
          <span className="font-display text-xs font-semibold uppercase tracking-widest text-brand-muted">
            Capacidades & Enfoque
          </span>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-brand-text mt-4">
            Negocio, Operaciones y Ejecución Técnica
          </h1>
        </TransitionView>
        <TransitionView delay={0.2} yOffset={15}>
          <p className="mt-6 text-base sm:text-lg text-brand-muted font-sans leading-relaxed text-pretty">
            Mi perfil combina la formación en Administración y Dirección de Empresas (ADE) con la experiencia práctica como Cofundador y COO en Deskly y el desarrollo de software moderno. Esta intersección me permite entender tanto la cuenta de resultados y la operativa diaria como la arquitectura del producto.
          </p>
        </TransitionView>
        <TransitionView delay={0.3} yOffset={15} className="mt-8 flex flex-wrap gap-4">
          <OpenChatButton variant="secondary" className="border-indigo-500/20 text-indigo-700 hover:border-indigo-500 hover:text-indigo-900 bg-indigo-500/5">
            Preguntar a mi IA
          </OpenChatButton>
        </TransitionView>
      </section>

      {/* Capabilities Breakdown */}
      <section className="border-t border-brand-border pt-16 sm:pt-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div className="lg:col-span-4">
            <TransitionView yOffset={15}>
              <span className="font-display text-xs font-semibold uppercase tracking-widest text-brand-muted">
                Áreas de Trabajo
              </span>
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-brand-text mt-2 leading-tight">
                Dónde aporto valor en un equipo o proyecto
              </h2>
            </TransitionView>
          </div>

          <div className="lg:col-span-8 space-y-16">
            {capabilities.map((item, index) => (
              <TransitionView
                key={item.number}
                yOffset={25}
                delay={index * 0.05}
                className="grid grid-cols-1 md:grid-cols-12 gap-4 sm:gap-6 border-b border-brand-border/60 pb-12"
              >
                {/* Number */}
                <div className="md:col-span-2">
                  <span className="font-display text-lg font-semibold text-brand-muted font-mono block">
                    {item.number} /
                  </span>
                </div>

                {/* Description and Highlights */}
                <div className="md:col-span-10 space-y-4">
                  <h3 className="font-display text-xl font-bold text-brand-text">
                    {item.title}
                  </h3>
                  <p className="text-brand-muted text-sm sm:text-base leading-relaxed text-pretty">
                    {item.description}
                  </p>

                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 pt-2">
                    {item.highlights.map((highlight, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-xs text-brand-muted">
                        <Check className="w-3.5 h-3.5 text-brand-text shrink-0 mt-0.5" />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </TransitionView>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="bg-brand-dark text-brand-bg p-8 sm:p-16 lg:p-20 relative overflow-hidden select-none">
        <div className="absolute inset-0 opacity-5 bg-[linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)] bg-[size:40px_40px]" />

        <div className="relative z-10 flex flex-col items-center text-center space-y-6 sm:space-y-8 max-w-2xl mx-auto">
          <TransitionView yOffset={20}>
            <span className="font-display text-xs font-semibold uppercase tracking-widest opacity-60">
              Oportunidades & Deskly
            </span>
          </TransitionView>

          <TransitionView yOffset={20} delay={0.1}>
            <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-white leading-tight">
              ¿Conversamos?
            </h2>
          </TransitionView>

          <TransitionView yOffset={20} delay={0.2}>
            <p className="text-sm sm:text-base opacity-75 font-sans leading-relaxed text-pretty">
              Si buscas incorporar un perfil híbrido de ADE, operaciones y tecnología, o si quieres conocer más sobre Deskly como cliente, partner o inversor, estaré encantado de hablar.
            </p>
          </TransitionView>

          <TransitionView yOffset={20} delay={0.3} className="pt-2 flex flex-wrap gap-4 justify-center">
            <Button href="/contacto" variant="primary" className="bg-white text-brand-dark hover:bg-transparent hover:text-white border-white">
              Contactar
            </Button>
            <Button href="/sobre-mi" variant="secondary" className="border-white/20 text-white hover:border-white hover:bg-white/10">
              Ver CV Completo
            </Button>
          </TransitionView>
        </div>
      </section>
    </Container>
  );
}
