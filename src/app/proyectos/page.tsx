import type { Metadata } from "next";
import React from "react";
import Container from "@/components/ui/container";
import Button from "@/components/ui/button";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import TransitionView from "@/components/ui/transition-view";

export const metadata: Metadata = {
  title: "Proyectos & Sistemas | Noé Hidalgo",
  description:
    "Deskly (Cofundador & COO) y sistemas digitales propios: Trading Bot en Python, CRM Deskly, Web Deskly y Energía León.",
  alternates: {
    canonical: "/proyectos",
  },
  openGraph: {
    title: "Proyectos & Sistemas | Noé Hidalgo",
    description:
      "Deskly (Cofundador & COO) y sistemas digitales propios: Trading Bot en Python, CRM Deskly, Web Deskly y Energía León.",
    url: "https://www.hidalgonoe.com/proyectos",
  },
};

interface Project {
  slug: string;
  title: string;
  name: string;
  category: string;
  tags: string[];
  description: string;
  cardTagline: string;
  caseStudyNumber: string;
  bgColor: string;
  textColor: string;
  borderColor: string;
  ctaLabel?: string;
  liveUrl?: string;
  logoUrl?: string;
}

const startupProject: Project = {
  slug: "deskly",
  title: "DESKLY: Plataforma de IA Operativa B2B",
  name: "DESKLY",
  category: "Startup B2B · Cofundador & COO",
  tags: ["Cofundador & COO", "Operaciones B2B", "Implantación On-Premise", "Outbound B2B", "Posicionamiento"],
  description:
    "Startup tecnológica B2B fundada en Sevilla en 2026 enfocada en pymes industriales y distribuidoras técnicas. Conecta ERP, CRM, Excel, correo y manuales técnicos mediante chat corporativo y terminal de voz manos libres en red local, sin cambiar el software actual. Como COO, lidero operaciones e implantación llave en mano, desarrollo de negocio B2B y marketing/posicionamiento.",
  cardTagline: "IA operativa on-premise para pymes industriales conectada a ERP, CRM y voz manos libres.",
  caseStudyNumber: "01",
  bgColor: "bg-[#0b1120]",
  textColor: "text-white",
  borderColor: "border-white/10",
  ctaLabel: "Explorar Deskly y mi rol",
  liveUrl: "https://desklyy.com/",
  logoUrl: "/deskly-logo.jpg",
};

const ownBuilds: Project[] = [
  {
    slug: "quant-spot-bot",
    title: "Sistema Cuantitativo Autónomo de Trading Spot con Comité Adversarial de IA",
    name: "TRADING BOT",
    category: "Sistema Cuantitativo · Python & IA",
    tags: ["Python", "ArcticDB", "FastAPI", "Gemini API", "Pytest", "Linux / GCP"],
    description:
      "Sistema autónomo de trading algorítmico en mercado Spot 1x (/EUR en Bitvavo) bajo arquitectura de desk cuantitativo: datos versionados en ArcticDB/LMDB (zero lookahead bias), estrategias matemáticas deterministas, motor de riesgo inmutable con bloqueo macroeconómico, comité de IA adversarial de doble capa (política Fail-Closed), validación Out-of-Sample/Monte Carlo/DSR, dashboard FastAPI por túnel SSH y despliegue 24/7 con systemd en Google Cloud (Madrid).",
    cardTagline: "Trading Spot 1x determinista con comité adversarial de IA, riesgo inmutable y despliegue 24/7 en GCP.",
    caseStudyNumber: "01",
    bgColor: "bg-[#141418]",
    textColor: "text-white",
    borderColor: "border-white/10",
  },
  {
    slug: "crm-deskly",
    title: "CRM DESKLY: CRM B2B a Medida con Outlook, Presupuestos PDF y API",
    name: "CRM DESKLY",
    category: "Software B2B · Next.js & Supabase",
    tags: ["Next.js 15", "TypeScript", "Supabase", "Microsoft Graph", "PDF", "Tailwind CSS"],
    description:
      "CRM interno B2B desarrollado a medida con Next.js 15, React 19, TypeScript y Supabase (Auth SSR, MFA y Realtime). Incluye pipelines Kanban drag-and-drop, gestión de empresas, contactos, deals y tareas, campos personalizados, paleta de comandos, generación/envío de presupuestos en PDF, integración bidireccional con Outlook y Calendario (Microsoft Graph), cuestionarios operativos y API REST v1 con webhooks de leads.",
    cardTagline: "CRM B2B propio con pipelines Kanban, Microsoft Graph (Outlook), presupuestos PDF y API REST.",
    caseStudyNumber: "02",
    bgColor: "bg-[#111827]",
    textColor: "text-white",
    borderColor: "border-white/10",
  },
  {
    slug: "web-deskly",
    title: "WEB DESKLY: Web Corporativa, Diagnóstico Operativo & SEO/GEO",
    name: "WEB DESKLY",
    category: "Web Corporativa & Captación B2B",
    tags: ["React", "TypeScript", "Vite", "Serverless API", "SEO / GEO", "llms.txt"],
    description:
      "Sitio web corporativo de Deskly desarrollado con React, TypeScript, Vite y funciones serverless en Vercel. Incorpora un cuestionario interactivo de diagnóstico operativo conectado al flujo comercial, endpoints de diagnóstico y optimización técnica SEO y GEO/AEO (llms.txt, llms-full.txt y sitemap).",
    cardTagline: "Web corporativa B2B con cuestionario de diagnóstico operativo, API serverless y SEO/GEO.",
    caseStudyNumber: "03",
    bgColor: "bg-[#0f172a]",
    textColor: "text-white",
    borderColor: "border-white/10",
    liveUrl: "https://desklyy.com/",
  },
  {
    slug: "energialeon",
    title: "ENERGÍA LEÓN: Automatización de Asesoría Energética",
    name: "ENERGÍA LEÓN",
    category: "Web Corporativa & Automatización CRM",
    tags: ["HTML5", "Tailwind CSS", "JavaScript", "CRM Integration", "SEO"],
    description:
      "Diseño y desarrollo web corporativo para una asesoría de luz y gas. Implementación de un cuestionario interactivo integrado con su CRM y Google Workspace, configuración de emails y estrategia SEO con posicionamiento en el Top 3.",
    cardTagline: "Automatización comercial conectada a CRM y posicionamiento SEO local en el Top 3.",
    caseStudyNumber: "04",
    bgColor: "bg-[#0d2a1b]",
    textColor: "text-white",
    borderColor: "border-emerald-950/20",
  },
];

function ProjectRow({
  project,
  isEven,
  cardPrefix,
}: {
  project: Project;
  isEven: boolean;
  cardPrefix: string;
}) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-center">
      {/* Image / Card Block */}
      <TransitionView
        yOffset={40}
        className={`lg:col-span-7 ${isEven ? "lg:order-1" : "lg:order-2"}`}
      >
        <Link href={`/proyectos/${project.slug}`} className="block group">
          <div
            className={`${project.bgColor} ${project.textColor} aspect-[1.1/1] sm:aspect-[16/10] flex flex-col justify-between p-6 sm:p-12 relative overflow-hidden select-none cursor-pointer border ${project.borderColor}`}
          >
            <div className="absolute inset-0 opacity-5 pointer-events-none bg-[linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)] bg-[size:28px_28px]" />

            <div className="relative z-10 flex flex-col sm:flex-row sm:justify-between sm:items-start gap-3 w-full items-start">
              <span className="font-display text-xs tracking-widest uppercase opacity-60">
                {cardPrefix} / {project.caseStudyNumber}
              </span>
              <span className="font-display text-[10px] sm:text-xs tracking-wider border border-current/20 px-2.5 py-0.5 rounded-full uppercase max-w-fit">
                {project.category}
              </span>
            </div>

            <div className="relative z-10 my-auto py-4 sm:py-8">
              <div className="flex items-center gap-4 mb-3">
                {project.logoUrl && (
                  <Image
                    src={project.logoUrl}
                    alt={`Logo de ${project.name}`}
                    width={56}
                    height={56}
                    className="w-12 h-12 sm:w-14 sm:h-14 object-cover border border-white/15 shrink-0"
                  />
                )}
                <h3 className="font-display text-3xl sm:text-6xl font-bold tracking-tighter leading-none">
                  {project.name}.
                </h3>
              </div>
              <p className="text-xs sm:text-base opacity-75 font-sans max-w-md">
                {project.cardTagline}
              </p>
            </div>

            <div className="relative z-10 flex justify-between items-end w-full border-t border-current/10 pt-4">
              <div className="flex flex-wrap gap-x-4 gap-y-1 text-[10px] sm:text-xs font-mono opacity-50">
                {project.tags.slice(0, 3).map((t) => (
                  <span key={t}>{t.toUpperCase()}</span>
                ))}
              </div>
              <span className="text-xs font-display font-medium tracking-tight border-b border-current/30 group-hover:border-current transition-colors">
                VER DETALLES
              </span>
            </div>
          </div>
        </Link>
      </TransitionView>

      {/* Text Description Block */}
      <TransitionView
        yOffset={40}
        className={`lg:col-span-5 flex flex-col justify-center space-y-6 ${
          isEven ? "lg:order-2" : "lg:order-1"
        }`}
      >
        <div className="space-y-2">
          <span className="font-display text-xs font-semibold uppercase tracking-wider text-brand-muted">
            {project.category}
          </span>
          <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-brand-text leading-tight">
            {project.title}
          </h3>
        </div>

        <p className="text-brand-muted text-sm sm:text-base font-sans leading-relaxed text-pretty">
          {project.description}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 pt-2">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="text-xs font-mono px-2.5 py-1 bg-brand-dark/5 text-brand-dark rounded-none"
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="pt-4 flex flex-wrap gap-3 items-center">
          <Link
            href={`/proyectos/${project.slug}`}
            className="inline-flex items-center gap-1.5 font-display text-sm font-medium tracking-tight transition-all duration-300 bg-transparent text-brand-text px-6 py-3 border border-brand-dark/20 hover:border-brand-dark active:scale-98 rounded-none"
          >
            {project.ctaLabel || "Ver Detalles"}
            <span className="flex items-center">
              <ArrowUpRight className="w-4 h-4 stroke-[1.5]" />
            </span>
          </Link>
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-display text-sm font-medium tracking-tight transition-all duration-300 bg-brand-dark text-white px-6 py-3 hover:bg-brand-dark/90 rounded-none"
            >
              Visitar Web
              <ArrowUpRight className="w-4 h-4 stroke-[1.5]" />
            </a>
          )}
        </div>
      </TransitionView>
    </div>
  );
}

export default function Proyectos() {
  return (
    <Container className="space-y-20 sm:space-y-28">
      {/* Page Header */}
      <section className="max-w-3xl pt-10 md:pt-16">
        <TransitionView delay={0.1} yOffset={15}>
          <span className="font-display text-xs font-semibold uppercase tracking-widest text-brand-muted">
            Portfolio & Trayectoria
          </span>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-brand-text mt-4">
            Proyectos & Sistemas
          </h1>
        </TransitionView>
        <TransitionView delay={0.2} yOffset={15}>
          <p className="mt-6 text-base sm:text-lg text-brand-muted font-sans leading-relaxed text-pretty">
            Divido mi trabajo en dos bloques diferenciados: por un lado, mi labor como Cofundador & COO en <strong>Deskly</strong> (operaciones, negocio y posicionamiento); por otro, las páginas web y sistemas digitales que he diseñado y programado personalmente.
          </p>
        </TransitionView>
      </section>

      {/* Section 1: Deskly (Startup & Dirección Operativa) */}
      <section className="border-t border-brand-border pt-14 sm:pt-16 space-y-12">
        <TransitionView yOffset={15} className="max-w-2xl">
          <span className="font-display text-xs font-semibold uppercase tracking-widest text-brand-muted">
            01 / Startup & Dirección Operativa
          </span>
          <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-brand-text mt-2">
            Deskly — Cofundador & COO
          </h2>
          <p className="mt-3 text-sm sm:text-base text-brand-muted font-sans leading-relaxed text-pretty">
            Proyecto empresarial B2B donde lidero operaciones e implantación llave en mano, desarrollo comercial y posicionamiento de producto.
          </p>
        </TransitionView>

        <ProjectRow project={startupProject} isEven={true} cardPrefix="STARTUP B2B" />
      </section>

      {/* Section 2: Webs & Sistemas Propios */}
      <section className="border-t border-brand-border pt-14 sm:pt-16 space-y-16 sm:space-y-24 pb-12">
        <TransitionView yOffset={15} className="max-w-2xl">
          <span className="font-display text-xs font-semibold uppercase tracking-widest text-brand-muted">
            02 / Webs & Sistemas Propios
          </span>
          <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-brand-text mt-2">
            Desarrollo Web, Automatizaciones & Software
          </h2>
          <p className="mt-3 text-sm sm:text-base text-brand-muted font-sans leading-relaxed text-pretty">
            Sitios web, integraciones y sistemas digitales diseñados y desarrollados técnicamente por mí de principio a fin.
          </p>
        </TransitionView>

        <div className="space-y-24 sm:space-y-32">
          {ownBuilds.map((project, index) => (
            <ProjectRow
              key={project.slug}
              project={project}
              isEven={index % 2 === 0}
              cardPrefix="WEB & SISTEMA"
            />
          ))}
        </div>
      </section>

      {/* Sutil Footer CTA inside Section */}
      <section className="border-t border-brand-border py-16 sm:py-24 text-center max-w-xl mx-auto space-y-6">
        <TransitionView yOffset={15}>
          <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-brand-text">
            ¿Quieres saber más sobre alguno de estos proyectos?
          </h2>
          <p className="mt-3 text-sm text-brand-muted font-sans leading-relaxed text-pretty">
            Si representas a una empresa, eres inversor o te interesa conocer en detalle mi trabajo en Deskly o mi perfil profesional, puedes escribirme directamente.
          </p>
        </TransitionView>
        <TransitionView yOffset={15} delay={0.1} className="pt-2">
          <Button href="/contacto" variant="primary" showArrow>
            Ir a Contacto
          </Button>
        </TransitionView>
      </section>
    </Container>
  );
}
