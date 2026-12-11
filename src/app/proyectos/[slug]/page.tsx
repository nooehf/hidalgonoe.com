import type { Metadata } from "next";
import React from "react";
import { notFound } from "next/navigation";
import Container from "@/components/ui/container";
import Button from "@/components/ui/button";
import TransitionView from "@/components/ui/transition-view";
import { Check, ArrowLeft, Calendar, User, Eye } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

interface CaseStudy {
  slug: string;
  name: string;
  category: string;
  client: string;
  date: string;
  role: string;
  tags: string[];
  bannerBg: string;
  bannerBorder: string;
  tagline: string;
  liveUrl?: string;
  logoUrl?: string;
  githubUrl?: string;
  inDevelopment?: boolean;
  
  problemTitle?: string;
  problemText: string;
  problemDetails: string[];
  
  solutionTitle?: string;
  solutionText: string;
  solutionDetails: string[];
  
  resultTitle?: string;
  resultText: string;
  resultStats: { label: string; value: string }[];
  resultDetails: string[];
}

const caseStudies: Record<string, CaseStudy> = {
  deskly: {
    slug: "deskly",
    name: "DESKLY",
    category: "Startup B2B · IA Operativa On-Premise",
    client: "Pymes industriales y distribuidoras técnicas",
    date: "2026 – Actualidad",
    role: "Cofundador & COO (Chief Operating Officer)",
    tags: ["IA Operativa", "On-Premise", "ERP & CRM", "Operaciones B2B", "Outbound & Estrategia"],
    bannerBg: "bg-[#0b1120]",
    bannerBorder: "border-white/10",
    tagline: "Plataforma de IA operativa para pymes industriales y distribuidoras técnicas que unifica ERP, CRM, documentación y voz manos libres en red local, sin cambiar su software actual.",
    liveUrl: "https://desklyy.com/",
    logoUrl: "/deskly-logo.jpg",

    problemTitle: "¿Qué es Deskly y qué resuelve?",
    problemText: "Deskly es una startup tecnológica B2B fundada en Sevilla en 2026 que desarrolla una plataforma de IA operativa para empresas, con foco especial en pymes industriales y distribuidoras técnicas. Su objetivo es eliminar el trabajo manual repetitivo cuando los equipos hacen de puente entre herramientas desconectadas: ERP (Sage, SAP, Odoo, Navision, Holded, Factusol), CRM (HubSpot, Salesforce), hojas de Excel, bases de datos, correo electrónico, calendario y carpetas de PDFs o manuales técnicos.",
    problemDetails: [
      "Consulta de información interna en segundos con cita exacta al documento o dato del ERP.",
      "Ejecución real de acciones de lectura y escritura: verificar stock, preparar y lanzar pedidos a proveedores, generar presupuestos conectados al CRM, localizar protocolos técnicos o agendar citas.",
      "Acceso unificado desde chat corporativo web o mediante un terminal de voz manos libres para taller, almacén o mostrador.",
      "Sin cambiar el software actual (cero migraciones traumáticas) y con privacidad total On-Premise en red local mediante un servidor compacto y silencioso en la oficina del cliente.",
    ],

    solutionTitle: "De qué me encargo (Cofundador & COO)",
    solutionText: "Como Chief Operating Officer (COO) y cofundador, no desarrollo el código de la plataforma, sino que me encargo de traducir la tecnología de Deskly en una operación real, escalable y rentable: desde cómo captamos e implantamos el producto en las empresas hasta cómo ordenamos nuestros procesos internos, costes y crecimiento.",
    solutionDetails: [
      "Operaciones e implantación en cliente (Llave en mano): diseño y estandarización del diagnóstico operativo entre oficina, compras, comercial y almacén/taller; definición de casos de uso, criterios de éxito y KPIs de impacto para cada despliegue; estructuración de la operativa interna y guías de puesta en marcha.",
      "Desarrollo de negocio y operación comercial: construcción y gestión del embudo comercial y CRM; campañas outbound B2B (cold email y cold calling) a Gerencia y Dirección de IT; preparación de propuestas técnico-económicas orientadas a ahorro de tiempo, control operativo y retorno medible.",
      "Marketing, posicionamiento y comunicación de producto: definición de ICP, propuesta de valor y diferenciación frente a consultoras a medida e IAs genéricas; creación y dirección del sistema visual documental, materiales comerciales, dossieres, piezas audiovisuales y presencia en ecosistema emprendedor.",
    ],

    resultTitle: "Claves del Modelo",
    resultText: "Deskly combina despliegue llave en mano en red local con una operación B2B estructurada para que las pymes industriales adopten IA operativa sin fricción ni riesgo de privacidad.",
    resultStats: [
      { label: "Despliegue", value: "On-Premise" },
      { label: "Interfaces", value: "Web + Voz" },
      { label: "Rol", value: "COO" },
    ],
    resultDetails: [
      "Operaciones e implantación: diagnóstico operativo entre oficina, compras, comercial y almacén/taller; definición de casos de uso, KPIs de impacto y guías de despliegue llave en mano.",
      "Desarrollo de negocio B2B: embudo comercial y CRM, campañas outbound (cold email y cold calling) a Gerencia y Dirección de IT, y propuestas técnico-económicas orientadas a retorno medible.",
      "Marketing y posicionamiento: definición de ICP, propuesta de valor frente a consultoras e IAs genéricas, sistema visual documental, dossieres y piezas audiovisuales de producto.",
    ],
  },
  "quant-spot-bot": {
    slug: "quant-spot-bot",
    name: "TRADING BOT",
    category: "Sistema Cuantitativo · Python & IA",
    client: "Proyecto Propio (Producción 24/7)",
    date: "2026",
    role: "Diseño, Desarrollo Cuantitativo & Despliegue Cloud",
    tags: ["Python", "ArcticDB (LMDB)", "FastAPI", "Gemini API", "Pytest", "Linux / systemd", "GCP"],
    bannerBg: "bg-[#141418]",
    bannerBorder: "border-white/10",
    tagline: "Sistema autónomo de trading algorítmico Spot 1x (/EUR en Bitvavo) con estrategias matemáticas deterministas, control de riesgo inmutable y comité adversarial de IA de doble capa.",

    problemTitle: "Arquitectura Modular y Principios de Diseño",
    problemText: "Diseñado bajo arquitectura de desk cuantitativo institucional con separación estricta de responsabilidades para que ningún fallo aislado comprometa el capital. Toda señal técnica nace y se verifica matemáticamente en Python en Spot 1x (sin apalancamiento ni cortos automáticos), mientras la IA audita contexto y riesgos bajo política Fail-Closed.",
    problemDetails: [
      "Capa de Datos e Integridad (ArcticDB + LMDB): histórico versionado e inmutable (zero lookahead bias), validación automática de gaps, duplicados y frescura de velas, e ingesta horaria de RSS y calendario macroeconómico de alto impacto.",
      "Motor Cuantitativo Multi-Estrategia (100% Determinista): estrategias complementarias para distintos regímenes de mercado (tendencia diaria, ignición de volumen intradía y rebotes tras capitulación); la IA nunca inventa señales ni calcula tamaños.",
      "Comité Adversarial de IA Multi-Nivel: Nivel 1 (Gatekeeper de Noticias), Nivel 2A (Analista Cuantitativo con memoria operativa de errores) y Nivel 2B (Escéptico Aislado que audita solo métricas y conclusión sin acceso a noticias ni prompt del Analista), con política Fail-Closed ante fallos.",
      "Motor de Riesgo Independiente e Inmutable: riesgo fijo ajustado por volatilidad, límite de posiciones y correlación, escalera automática por drawdown y bloqueo macroeconómico automático ante eventos de alto impacto (NFP, IPC, Fed/BCE).",
    ],

    solutionTitle: "Rigor Estadístico, Seguridad y Observabilidad",
    solutionText: "Todo cambio en reglas o filtros sigue un protocolo anti-overfitting con partición Out-of-Sample y Walk-Forward, costes realistas de fricción (comisiones y slippage con estrés a doble coste), simulaciones de Monte Carlo y Deflated Sharpe Ratio (DSR). En producción corre 24/7 en Linux (Google Cloud, Madrid) orquestado con servicios y timers systemd.",
    solutionDetails: [
      "Ejecución Paper y Live con Stop Loss nativo obligatorio, reconciliación continua de saldos, demonio vigilante (heartbeat), kill-switch físico (./KILL) y alertas/reportes diarios por Telegram.",
      "Dashboard Web en Tiempo Real (FastAPI + Uvicorn): panel de solo lectura accesible únicamente mediante túnel SSH cifrado (sin puertos públicos) con equity, drawdown, posiciones, señales vetadas e incidentes.",
      "Seguridad y Testing: claves API sin permisos de retirada, aislamiento entre agentes de IA y secretos (.env), y suite automatizada en pytest que valida límites de riesgo, bloqueos macro y fail-closed antes de cada despliegue.",
    ],

    resultTitle: "Stack y Operación",
    resultText: "Desplegado en servidor cloud Linux (Google Cloud, región Madrid) con servicios systemd independientes para ingesta de noticias, escáner periódico, vigilancia continua, dashboard y reportes.",
    resultStats: [
      { label: "Operación", value: "24/7" },
      { label: "Mercado", value: "Spot 1x" },
      { label: "Infraestructura", value: "GCP" },
    ],
    resultDetails: [
      "Python · Pandas / NumPy · ArcticDB (LMDB) · FastAPI · Uvicorn · Pydantic.",
      "CCXT / REST APIs · Gemini API (Structured Outputs & Decisions) · Telegram Bot API.",
      "Pytest · Linux / systemd · Google Cloud (Madrid) · Git / GitHub.",
    ],
  },
  "crm-deskly": {
    slug: "crm-deskly",
    name: "CRM DESKLY",
    category: "Software B2B · Next.js & Supabase",
    client: "Operación Comercial Interna (Deskly)",
    date: "2026",
    role: "Diseño & Desarrollo Full-Stack",
    tags: ["Next.js 15", "React 19", "TypeScript", "Supabase", "Microsoft Graph", "Tailwind CSS"],
    bannerBg: "bg-[#111827]",
    bannerBorder: "border-white/10",
    tagline: "CRM B2B construido a medida con pipelines Kanban, integración bidireccional con Outlook y Calendario (Microsoft Graph), presupuestos PDF y API REST.",

    problemText: "Para gestionar el embudo comercial B2B, las campañas outbound, el envío de cuestionarios de diagnóstico y los presupuestos de Deskly sin depender de licencias rígidas, diseñé y programé un CRM propio adaptado exactamente a nuestra operativa.",
    problemDetails: [
      "Necesidad de unificar empresas, contactos, deals, tareas y proyectos operativos en una sola interfaz rápida.",
      "Integración directa con el correo y calendario corporativo en Outlook sin salir del CRM.",
      "Emisión ágil de presupuestos en PDF con envío directo por email y seguimiento de estado.",
    ],

    solutionText: "Desarrollé la aplicación completa sobre Next.js 15 (App Router), React 19, TypeScript y Tailwind CSS, respaldada por Supabase (Auth SSR, MFA, base de datos relacional y Realtime). Incluye vista de dashboard con Recharts, tablero Kanban drag-and-drop, paleta de comandos (cmdk), campos personalizados dinámicos y API REST v1 autenticada.",
    solutionDetails: [
      "Módulos completos de Empresas, Contactos, Pipelines Kanban (@hello-pangea/dnd), Tareas, Calendario y Panel Operativo de Proyecto.",
      "Integración con Microsoft Graph (OAuth, webhooks, sincronización de emails y eventos de calendario) y webhooks de entrada de leads.",
      "Generador de presupuestos PDF con @react-pdf/renderer y envío automatizado, además de cuestionarios de diagnóstico operativo.",
    ],

    resultText: "Herramienta operativa diaria para centralizar toda la actividad comercial B2B, automatizar la entrada de leads desde la web y mantener trazabilidad completa de cada oportunidad.",
    resultStats: [
      { label: "Stack", value: "Next 15" },
      { label: "Base de Datos", value: "Supabase" },
      { label: "Integración", value: "MS Graph" },
    ],
    resultDetails: [
      "Next.js 15 · React 19 · TypeScript · Tailwind CSS · Recharts · cmdk.",
      "Supabase (SSR, Auth, MFA, Realtime) · @hello-pangea/dnd · @react-pdf/renderer.",
      "Microsoft Graph API · Webhooks de leads · API REST v1 con gestión de API Keys.",
    ],
  },
  "web-deskly": {
    slug: "web-deskly",
    name: "WEB DESKLY",
    category: "Web Corporativa & Captación B2B",
    client: "Deskly",
    date: "2026",
    role: "Diseño, Desarrollo Web & SEO/GEO",
    tags: ["React", "TypeScript", "Vite", "Serverless API", "SEO / GEO", "llms.txt"],
    bannerBg: "bg-[#0f172a]",
    bannerBorder: "border-white/10",
    tagline: "Web corporativa de Deskly con cuestionario interactivo de diagnóstico operativo, funciones serverless en Vercel y optimización SEO/GEO.",
    liveUrl: "https://desklyy.com/",

    problemText: "Deskly necesitaba una presencia web clara y profesional orientada a gerencia y dirección de IT de pymes industriales, capaz de explicar su propuesta on-premise y recoger diagnósticos operativos previos a la reunión.",
    problemDetails: [
      "Comunicar de forma directa una plataforma técnica compleja (ERP/CRM + voz + servidor local) en lenguaje de negocio.",
      "Capturar información operativa estructurada mediante un cuestionario de diagnóstico sin fricción.",
      "Asegurar visibilidad tanto en buscadores tradicionales como en motores de respuesta de IA (GEO/AEO).",
    ],

    solutionText: "Construí la web corporativa con Vite, React, TypeScript y funciones serverless en Vercel (/api/diagnostic y /api/cuestionario) para procesar los envíos y conectarlos con el flujo comercial.",
    solutionDetails: [
      "Cuestionario interactivo de diagnóstico operativo implementado en React/TypeScript conectado a endpoints serverless.",
      "Optimización SEO técnica y manifiestos GEO/AEO (llms.txt, llms-full.txt, sitemap.xml y robots.txt).",
      "Presentación visual de integraciones con ERPs, CRMs y herramientas corporativas.",
    ],

    resultText: "Web rápida y orientada a captación B2B cualificada, integrada con el flujo operativo y comercial.",
    resultStats: [
      { label: "Build", value: "Vite" },
      { label: "Backend", value: "Serverless" },
      { label: "Visibilidad", value: "SEO+GEO" },
    ],
    resultDetails: [
      "React · TypeScript · Vite · CSS/JS · Vercel Serverless Functions.",
      "Cuestionario de diagnóstico operativo y flujo de captación B2B.",
      "SEO técnico + llms.txt / llms-full.txt para indexación en buscadores y LLMs.",
    ],
  },
  energialeon: {
    slug: "energialeon",
    name: "ENERGÍA LEÓN",
    category: "Asesoría Energética & Digitalización",
    client: "Asesoría Energética León",
    date: "Marzo 2026",
    role: "Diseño Web & Automatización de Negocio",
    tags: ["HTML5", "Tailwind CSS", "JavaScript", "Google Workspace", "CRM Integration", "SEO"],
    bannerBg: "bg-[#0d2a1b]",
    bannerBorder: "border-emerald-900/20",
    tagline: "Diseño web, configuración de correos corporativos e integración automatizada de cuestionario con CRM y Google Workspace.",
    liveUrl: "https://energialeon.com",
    
    problemText: "Asesoría Energética León necesitaba dar el salto al canal digital para captar clientes en España. Su flujo de trabajo diario era 100% manual: recibían facturas, anotaban datos en papel y analizaban los consumos de luz y gas uno a uno. El reto principal era crear una plataforma que automatizara la captación, recopilara la información de los clientes de forma estructurada y los posicionara localmente frente a competidores en buscadores.",
    problemDetails: [
      "Proceso de análisis manual propenso a errores al transcribir datos de consumo.",
      "Inexistencia de presencia digital corporativa, dominio propio o correos profesionales.",
      "Dificultad para recibir, organizar y archivar facturas de luz/gas enviadas por clientes."
    ],
    
    solutionText: "Diseñé y desarrollé un sitio web de alto rendimiento centrado en la conversión. Implementé un cuestionario interactivo optimizado para que los clientes adjunten sus datos de consumo de forma muy intuitiva. Conecté este formulario mediante automatizaciones directamente con el CRM y el entorno de Google Workspace (Google Drive/Sheets) del asesor para que cada solicitud entrante cree una ficha estructurada automáticamente. Además, configuré la infraestructura de dominios, emails corporativos y ejecuté una estrategia de SEO local localizando palabras clave altamente competitivas.",
    solutionDetails: [
      "Creación de un cuestionario digital paso a paso con validaciones en tiempo real.",
      "Automatización mediante conexiones webhooks para enviar respuestas al CRM y almacenar facturas en Google Drive.",
      "Optimización técnica de velocidad, metaetiquetas estructuradas y SEO On-Page local."
    ],
    
    resultText: "La integración digital transformó radicalmente la operativa diaria del negocio, liberando más de la mitad del tiempo de trabajo administrativo y automatizando el flujo de entrada de clientes. La web logró posicionarse de forma consistente en el Top 3 de los resultados locales de búsqueda en Google.",
    resultStats: [
      { label: "Posición en Google", value: "Top 3" },
      { label: "Tiempo Administrativo", value: "-60%" },
      { label: "Sistemas Conectados", value: "3" }
    ],
    resultDetails: [
      "Automatización total del 100% de las solicitudes entrantes directo al CRM.",
      "Configuración profesional de la identidad digital (emails corporativos con entregabilidad optimizada).",
      "Ahorro masivo de tiempo operativo y unificación del canal de comunicación con el cliente."
    ]
  }
};

export async function generateStaticParams() {
  return [
    { slug: "deskly" },
    { slug: "quant-spot-bot" },
    { slug: "crm-deskly" },
    { slug: "web-deskly" },
    { slug: "energialeon" }
  ];
}

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = caseStudies[slug];

  if (!project) {
    return {
      title: "Proyecto no encontrado | Noé Hidalgo",
    };
  }

  return {
    title: `${project.name} | Proyectos — Noé Hidalgo`,
    description: project.tagline,
    alternates: {
      canonical: `/proyectos/${project.slug}`,
    },
    openGraph: {
      title: `${project.name} | Proyectos — Noé Hidalgo`,
      description: project.tagline,
      url: `https://www.hidalgonoe.com/proyectos/${project.slug}`,
    },
  };
}

export default async function ProyectoDetail({ params }: PageProps) {
  const { slug } = await params;
  const project = caseStudies[slug];

  if (!project) {
    notFound();
  }

  const isLight = project.bannerBg === "bg-[#f5f2eb]";

  return (
    <Container className="space-y-16 md:space-y-24">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            "itemListElement": [
              {
                "@type": "ListItem",
                "position": 1,
                "name": "Inicio",
                "item": "https://www.hidalgonoe.com/"
              },
              {
                "@type": "ListItem",
                "position": 2,
                "name": "Proyectos",
                "item": "https://www.hidalgonoe.com/proyectos"
              },
              {
                "@type": "ListItem",
                "position": 3,
                "name": project.name,
                "item": `https://www.hidalgonoe.com/proyectos/${project.slug}`
              }
            ]
          })
        }}
      />
      {/* Back to projects & Header link */}
      <div className="pt-4">
        <Link
          href="/proyectos"
          className="inline-flex items-center gap-2 text-sm text-brand-muted hover:text-brand-text transition-colors font-display"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Volver a Proyectos</span>
        </Link>
      </div>

      {/* Hero Showcase Block */}
      <section>
        <TransitionView yOffset={30}>
          <div
            className={`${project.bannerBg} ${
              isLight ? "text-brand-text" : "text-white"
            } border ${
              project.bannerBorder
            } p-6 sm:p-16 lg:p-24 aspect-[1.1/1] sm:aspect-[16/9] md:aspect-[21/9] flex flex-col justify-between relative overflow-hidden select-none`}
          >
            {/* Grid overlay */}
            <div className="absolute inset-0 opacity-5 bg-[linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)] bg-[size:32px_32px]" />

            <div className="relative z-10 flex justify-between items-start w-full">
              <span className="font-display text-xs tracking-widest uppercase opacity-60">
                PROYECTO DETALLADO
              </span>
              <span className="font-display text-xs tracking-wider border border-current/20 px-2.5 py-0.5 rounded-full uppercase">
                {project.category}
              </span>
            </div>

            <div className="relative z-10 py-4 sm:py-0">
              <div className="flex items-center gap-5 mb-4">
                {project.logoUrl && (
                  <Image
                    src={project.logoUrl}
                    alt={`Logo de ${project.name}`}
                    width={72}
                    height={72}
                    className="w-14 h-14 sm:w-[72px] sm:h-[72px] object-cover border border-white/15 shrink-0"
                  />
                )}
                <h1 className="font-display text-3xl sm:text-7xl lg:text-8xl font-bold tracking-tighter leading-none">
                  {project.name}.
                </h1>
              </div>
              <p className="text-xs sm:text-lg max-w-xl opacity-80 leading-relaxed font-sans text-pretty">
                {project.tagline}
              </p>
            </div>

            <div className="relative z-10 flex flex-wrap justify-between items-end gap-4 w-full border-t border-current/10 pt-6">
              <div className="flex flex-wrap gap-x-6 gap-y-2 text-xs font-mono opacity-60">
                <span className="flex items-center gap-1.5">
                  <User className="w-3.5 h-3.5" /> {project.role}
                </span>
                <span className="flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5" /> {project.date}
                </span>
              </div>
              <div className="flex flex-wrap gap-2">
                {project.tags.slice(0, 3).map((tag) => (
                  <span
                    key={tag}
                    className="text-[10px] font-mono border border-current/20 px-2.5 py-0.5"
                  >
                    {tag.toUpperCase()}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </TransitionView>
      </section>

      {/* Case Study Desglose Editorial */}
      {project.inDevelopment && (
        <TransitionView yOffset={20}>
          <div className="bg-brand-dark/3 border border-brand-dark/10 p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 rounded-none mb-12">
            <div className="space-y-1">
              <span className="inline-flex items-center gap-1.5 px-2 py-0.5 bg-indigo-500/10 text-indigo-600 dark:text-indigo-500 text-[10px] font-mono font-semibold uppercase tracking-wider rounded-none mb-1">
                Proyecto en Construcción
              </span>
              <h4 className="font-display text-base font-bold text-brand-text">
                Este software se encuentra actualmente en fase activa de desarrollo.
              </h4>
              <p className="text-xs text-brand-muted font-sans leading-relaxed max-w-2xl text-pretty">
                Estoy construyendo y afinando los módulos de reservas de servicios, gestión de stock, clientes (CRM) y programas de fidelización por puntos. El repositorio se actualiza constantemente a medida que avanzo la lógica y el backend.
              </p>
            </div>
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="shrink-0 inline-flex items-center gap-2 font-display text-xs font-semibold tracking-tight border border-brand-text bg-brand-text text-brand-bg px-4 py-2 hover:bg-transparent hover:text-brand-text transition-all duration-300 rounded-none uppercase"
              >
                Ver Código en GitHub →
              </a>
            )}
          </div>
        </TransitionView>
      )}

      {/* Case Study Desglose Editorial */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 pt-4">
        {/* Left Column: Problem & Solution (Editorial focus) */}
        <div className="lg:col-span-8 space-y-16">
          {/* El Reto */}
          <TransitionView yOffset={20} className="space-y-6">
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-brand-text border-b border-brand-border pb-3">
              {project.problemTitle || "El Reto del Proyecto"}
            </h2>
            <p className="text-brand-muted text-base sm:text-lg font-sans leading-relaxed text-pretty">
              {project.problemText}
            </p>
            <ul className="space-y-3 pt-2">
              {project.problemDetails.map((detail, idx) => (
                <li key={idx} className="flex items-start gap-3 text-sm text-brand-muted font-sans">
                  <span className="w-1.5 h-1.5 rounded-full bg-brand-dark mt-2 shrink-0" />
                  <span>{detail}</span>
                </li>
              ))}
            </ul>
          </TransitionView>

          {/* Cómo lo hice */}
          <TransitionView yOffset={20} className="space-y-6">
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-brand-text border-b border-brand-border pb-3">
              {project.solutionTitle || "Cómo lo Desarrollé"}
            </h2>
            <p className="text-brand-muted text-base sm:text-lg font-sans leading-relaxed text-pretty">
              {project.solutionText}
            </p>
            <ul className="space-y-3 pt-2">
              {project.solutionDetails.map((detail, idx) => (
                <li key={idx} className="flex items-start gap-3 text-sm text-brand-muted font-sans">
                  <span className="w-1.5 h-1.5 rounded-full bg-indigo-600 mt-2 shrink-0" />
                  <span>{detail}</span>
                </li>
              ))}
            </ul>
          </TransitionView>
        </div>

        {/* Right Column: Results and Stats Sidebar */}
        <div className="lg:col-span-4 space-y-10 lg:sticky lg:top-32 h-fit">
          <TransitionView yOffset={20} className="bg-brand-dark/3 border border-brand-dark/5 p-8 space-y-8">
            <h2 className="font-display text-xs font-semibold uppercase tracking-widest text-brand-text">
              {project.resultTitle || "Resultados"}
            </h2>
            
            {/* Stats Block */}
            <div className="grid grid-cols-1 gap-6 divide-y divide-brand-border">
              {project.resultStats.map((stat, idx) => (
                <div key={idx} className={`${idx > 0 ? "pt-5" : ""} space-y-1`}>
                  <p className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-brand-text leading-none">
                    {stat.value}
                  </p>
                  <p className="text-xs font-mono uppercase tracking-wider text-brand-muted">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>

            {(project.liveUrl || project.githubUrl) && (
              <div className="pt-6 border-t border-brand-border/40 flex flex-col gap-3">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center justify-center font-display text-xs sm:text-sm font-semibold tracking-tight bg-brand-text text-brand-bg px-6 py-3 hover:bg-transparent hover:text-brand-text border border-brand-text transition-all duration-300 rounded-none uppercase"
                  >
                    Visitar Sitio Web
                  </a>
                )}
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center justify-center font-display text-xs sm:text-sm font-semibold tracking-tight bg-transparent text-brand-text hover:bg-brand-text hover:text-brand-bg px-6 py-3 border border-brand-text transition-all duration-300 rounded-none uppercase"
                  >
                    Ver Código en GitHub
                  </a>
                )}
              </div>
            )}
          </TransitionView>

          {/* Impact summary list */}
          <TransitionView yOffset={20} delay={0.1} className="space-y-4 px-2">
            <h3 className="font-display text-sm font-bold text-brand-text">
              Logros & Conclusiones
            </h3>
            <ul className="space-y-3.5">
              {project.resultDetails.map((detail, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-xs text-brand-muted font-sans leading-relaxed">
                  <Check className="w-4 h-4 text-indigo-600 shrink-0 mt-0.5 stroke-[2.5]" />
                  <span>{detail}</span>
                </li>
              ))}
            </ul>
          </TransitionView>
        </div>
      </section>

      {/* Case Studies Navigation bar */}
      <section className="border-t border-brand-border pt-16 mt-16 flex flex-col sm:flex-row justify-between items-center gap-6">
        <TransitionView yOffset={10}>
          <Link
            href="/proyectos"
            className="group inline-flex items-center gap-2 font-display text-sm text-brand-muted hover:text-brand-text transition-colors"
          >
            <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
            <span>Volver al Portafolio</span>
          </Link>
        </TransitionView>
        <TransitionView yOffset={10} delay={0.1}>
          <Button href="/contacto" variant="primary" showArrow>
            Hablemos de tu idea
          </Button>
        </TransitionView>
      </section>
    </Container>
  );
}
