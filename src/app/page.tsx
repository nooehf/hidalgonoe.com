import React from "react";
import Link from "next/link";
import Image from "next/image";
import Container from "@/components/ui/container";
import Button from "@/components/ui/button";
import TransitionView from "@/components/ui/transition-view";
import OpenChatButton from "@/components/ui/open-chat-button";
import { ArrowUpRight, Mail, Download } from "lucide-react";

const credentials = [
  { label: "Startup B2B", value: "Cofundador & COO", sub: "Deskly · Sevilla" },
  { label: "Formación", value: "ADE + 2x BIP", sub: "US Sevilla · Haaga-Helia (FI)" },
  { label: "Sistemas Propios", value: "Trading Bot 24/7", sub: "Python · FastAPI · GCP" },
  { label: "Enfoque B2B", value: "Operaciones & GTM", sub: "Implantación · Outbound · CRM" },
];

const ownSystems = [
  {
    slug: "quant-spot-bot",
    number: "01",
    category: "Sistema Cuantitativo · IA",
    name: "TRADING BOT",
    summary:
      "Trading algorítmico Spot 1x (/EUR en Bitvavo) con estrategias deterministas, riesgo inmutable, comité adversarial de IA (Fail-Closed) y despliegue 24/7 en GCP.",
    tags: ["Python", "ArcticDB", "FastAPI", "Gemini API", "GCP"],
    accent: "bg-[#141418] text-white border-white/10",
  },
  {
    slug: "crm-deskly",
    number: "02",
    category: "Software B2B · Next.js",
    name: "CRM DESKLY",
    summary:
      "CRM B2B propio con Next.js 15 y Supabase: pipelines Kanban, Microsoft Graph (Outlook/Calendario), presupuestos PDF, cuestionarios y API REST.",
    tags: ["Next.js 15", "TypeScript", "Supabase", "MS Graph", "PDF"],
    accent: "bg-[#111827] text-white border-white/10",
  },
  {
    slug: "web-deskly",
    number: "03",
    category: "Web B2B · Serverless",
    name: "WEB DESKLY",
    summary:
      "Web corporativa de Deskly con cuestionario de diagnóstico operativo conectado al embudo comercial, funciones serverless y SEO/GEO (llms.txt).",
    tags: ["React", "TypeScript", "Vite", "Vercel", "SEO / GEO"],
    accent: "bg-[#0f172a] text-white border-white/10",
  },
  {
    slug: "energialeon",
    number: "04",
    category: "Web & Automatización CRM",
    name: "ENERGÍA LEÓN",
    summary:
      "Web corporativa y cuestionario digital integrado con CRM y Google Workspace (-60% tiempo administrativo) con posicionamiento SEO local en el Top 3.",
    tags: ["HTML5", "Tailwind", "JavaScript", "CRM", "SEO"],
    accent: "bg-[#0d2a1b] text-white border-emerald-950/20",
  },
];

const timelineHighlights = [
  {
    period: "2026 – Act.",
    title: "Cofundador & COO",
    org: "Deskly (Sevilla)",
    detail: "Operaciones, implantación llave en mano, desarrollo de negocio B2B y posicionamiento.",
  },
  {
    period: "2023 – Act.",
    title: "Grado en Administración y Dirección de Empresas (ADE)",
    org: "Universidad de Sevilla",
    detail: "Marketing estratégico, finanzas, análisis de viabilidad y dirección de operaciones.",
  },
  {
    period: "2025 & 2026",
    title: "2x Movilidad Internacional (BIP)",
    org: "Haaga-Helia University · Helsinki",
    detail: "Negociación internacional, ventas globales y soluciones tecnológicas en inglés.",
  },
  {
    period: "jun. 2026",
    title: "Facturación Electrónica y Sistemas Verifactu",
    org: "Acelera pyme",
    detail: "Ley Antifraude y adaptación técnica y operativa para PYMEs y autónomos.",
  },
];

export default function Home() {
  return (
    <Container className="space-y-20 md:space-y-28">
      {/* Hero + Credentials Strip */}
      <section className="pt-10 md:pt-16 space-y-12 md:space-y-16">
        <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-12 items-center w-full">
          {/* Left Column: Bio & CTAs */}
          <div className="lg:col-span-7 flex flex-col items-start max-w-2xl w-full">
            <TransitionView delay={0.1} yOffset={25}>
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-brand-dark/5 border border-brand-dark/10 mb-6 sm:mb-8">
                <span className="w-2 h-2 rounded-full bg-indigo-500 animate-pulse" />
                <span className="font-display text-xs font-medium tracking-tight text-brand-dark uppercase">
                  Cofundador & COO en Deskly · ADE & Producto Digital
                </span>
              </div>
            </TransitionView>

            <TransitionView delay={0.2} yOffset={25}>
              <h1 className="font-display text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-brand-text leading-[1.05] text-balance">
                Operaciones, negocio <br />
                y producto digital <br />
                en un mismo perfil.
              </h1>
            </TransitionView>

            <TransitionView delay={0.3} yOffset={25}>
              <p className="mt-8 text-lg sm:text-xl text-brand-muted font-sans leading-relaxed text-pretty">
                Soy Noé Hidalgo, Cofundador y COO en <strong>Deskly</strong> (startup B2B de IA operativa en Sevilla) y estudiante de ADE en la Universidad de Sevilla. Conecto la estrategia empresarial y la operación comercial con el desarrollo de software y sistemas propios.
              </p>
            </TransitionView>

            <TransitionView delay={0.4} yOffset={25} className="mt-10 sm:mt-12 flex flex-wrap gap-4 items-center">
              <Button href="/proyectos" variant="primary" showArrow>
                Ver Proyectos
              </Button>
              <Button href="/sobre-mi" variant="secondary">
                CV Completo
              </Button>
              <OpenChatButton variant="secondary" className="border-indigo-500/20 text-indigo-700 hover:border-indigo-500 hover:text-indigo-900 bg-indigo-500/5">
                Preguntar a mi IA
              </OpenChatButton>
            </TransitionView>
          </div>

          {/* Right Column: Editorial Speaker Portrait */}
          <TransitionView
            delay={0.3}
            yOffset={30}
            className="flex lg:col-span-5 justify-center lg:justify-end items-center w-full"
          >
            <div className="relative aspect-[4/5] w-full max-w-[360px] border border-brand-dark/15 bg-brand-dark/5 overflow-hidden select-none">
              <Image
                src="/noe-hidalgo.jpg"
                alt="Noé Hidalgo presentando en directo"
                width={416}
                height={520}
                priority
                className="w-full h-full object-cover object-top"
              />
              {/* Subtle Corner Crop-Marks */}
              <div className="absolute top-3 left-3 w-4 h-4 border-t border-l border-brand-dark/30 pointer-events-none" />
              <div className="absolute top-3 right-3 w-4 h-4 border-t border-r border-brand-dark/30 pointer-events-none" />
              <div className="absolute bottom-3 left-3 w-4 h-4 border-b border-l border-brand-dark/30 pointer-events-none" />
              <div className="absolute bottom-3 right-3 w-4 h-4 border-b border-r border-brand-dark/30 pointer-events-none" />
            </div>
          </TransitionView>
        </div>

        {/* Credentials Strip */}
        <TransitionView yOffset={15} delay={0.2}>
          <div className="grid grid-cols-2 lg:grid-cols-4 border border-brand-border divide-y lg:divide-y-0 lg:divide-x divide-brand-border bg-brand-dark/[0.02]">
            {credentials.map((item) => (
              <div key={item.label} className="p-5 sm:p-6 space-y-1">
                <span className="font-mono text-[10px] uppercase tracking-widest text-brand-muted block">
                  {item.label}
                </span>
                <p className="font-display text-base sm:text-lg font-bold tracking-tight text-brand-text">
                  {item.value}
                </p>
                <p className="text-xs text-brand-muted font-sans">{item.sub}</p>
              </div>
            ))}
          </div>
        </TransitionView>
      </section>

      {/* Block 1: Deskly (Cofundador & COO) */}
      <section className="border-t border-brand-border pt-16 sm:pt-20">
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-6 mb-12">
          <TransitionView yOffset={15}>
            <span className="font-display text-xs font-semibold uppercase tracking-widest text-brand-muted">
              01 / Startup & Dirección Operativa
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-brand-text mt-2">
              Deskly — Cofundador & COO
            </h2>
          </TransitionView>
          <TransitionView yOffset={15} delay={0.1}>
            <Button href="/proyectos/deskly" variant="minimal" showArrow>
              Ver caso de estudio completo
            </Button>
          </TransitionView>
        </div>

        <TransitionView yOffset={30} className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <Link href="/proyectos/deskly" className="lg:col-span-6 block group">
            <div className="bg-[#0b1120] text-brand-bg aspect-[1.1/1] sm:aspect-[16/10] flex flex-col justify-between p-6 sm:p-10 relative overflow-hidden select-none cursor-pointer border border-white/10">
              <div className="absolute inset-0 opacity-10 bg-[linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)] bg-[size:24px_24px]" />

              <div className="relative z-10 flex flex-col sm:flex-row sm:justify-between sm:items-start gap-3 w-full items-start">
                <span className="font-display text-xs tracking-widest uppercase opacity-60">
                  STARTUP B2B / SEVILLA 2026
                </span>
                <span className="font-display text-[10px] sm:text-xs tracking-wider border border-white/20 px-2.5 py-0.5 rounded-full max-w-fit">
                  COFUNDADOR & COO
                </span>
              </div>

              <div className="relative z-10 my-auto py-4">
                <div className="flex items-center gap-4 mb-3">
                  <Image
                    src="/deskly-logo.jpg"
                    alt="Logo de Deskly"
                    width={52}
                    height={52}
                    className="w-12 h-12 sm:w-14 sm:h-14 object-cover border border-white/15 shrink-0"
                  />
                  <h3 className="font-display text-4xl sm:text-5xl font-bold tracking-tighter text-white leading-none">
                    DESKLY.
                  </h3>
                </div>
                <p className="text-sm opacity-75 font-sans max-w-md text-pretty">
                  Plataforma de IA operativa on-premise que conecta ERP, CRM y documentación técnica para pymes industriales sin cambiar su software actual.
                </p>
              </div>

              <div className="relative z-10 flex justify-between items-end w-full border-t border-white/10 pt-4">
                <div className="flex flex-wrap gap-x-4 gap-y-1 text-[10px] sm:text-xs font-mono opacity-50">
                  <span>ON-PREMISE</span>
                  <span>ERP & CRM</span>
                  <span>VOZ & CHAT</span>
                </div>
                <span className="text-xs font-display font-medium tracking-tight border-b border-white/40 group-hover:border-white transition-colors">
                  EXPLORAR ROL
                </span>
              </div>
            </div>
          </Link>

          <div className="lg:col-span-6 flex flex-col justify-center space-y-6">
            <p className="text-brand-muted text-sm sm:text-base font-sans leading-relaxed text-pretty">
              En Deskly traduzco la tecnología en una operación real, escalable y rentable (no desarrollo el código de la plataforma, sino que lidero el negocio y su despliegue):
            </p>

            <div className="space-y-4">
              <div className="border-l-2 border-brand-dark/20 pl-4 space-y-1">
                <h3 className="font-display text-sm font-bold text-brand-text">
                  A. Operaciones e Implantación (Llave en mano)
                </h3>
                <p className="text-xs sm:text-sm text-brand-muted font-sans leading-relaxed">
                  Diagnóstico operativo, casos de uso, KPIs de impacto y guías de despliegue llave en mano sin sobrecargar a IT.
                </p>
              </div>
              <div className="border-l-2 border-brand-dark/20 pl-4 space-y-1">
                <h3 className="font-display text-sm font-bold text-brand-text">
                  B. Desarrollo de Negocio B2B
                </h3>
                <p className="text-xs sm:text-sm text-brand-muted font-sans leading-relaxed">
                  Embudo comercial y CRM, campañas outbound (cold email y cold calling) a Gerencia/IT y propuestas técnico-económicas con ROI medible.
                </p>
              </div>
              <div className="border-l-2 border-brand-dark/20 pl-4 space-y-1">
                <h3 className="font-display text-sm font-bold text-brand-text">
                  C. Marketing, Posicionamiento & Producto
                </h3>
                <p className="text-xs sm:text-sm text-brand-muted font-sans leading-relaxed">
                  Definición de ICP, diferenciación competitiva, sistema visual documental, dossieres y presencia en ecosistema emprendedor.
                </p>
              </div>
            </div>

            <div className="pt-2 flex flex-wrap gap-3 items-center">
              <Button href="/proyectos/deskly" variant="secondary" showArrow>
                Ver detalle de Deskly y mi rol
              </Button>
              <a
                href="https://desklyy.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-display text-sm font-medium tracking-tight transition-all duration-300 bg-brand-dark text-white px-5 py-3 hover:bg-brand-dark/90 rounded-none"
              >
                Visitar desklyy.com
                <ArrowUpRight className="w-4 h-4 stroke-[1.5]" />
              </a>
            </div>
          </div>
        </TransitionView>
      </section>

      {/* Block 2: Own Webs & Systems */}
      <section className="border-t border-brand-border pt-16 sm:pt-20">
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-6 mb-12">
          <TransitionView yOffset={15}>
            <span className="font-display text-xs font-semibold uppercase tracking-widest text-brand-muted">
              02 / Webs & Sistemas Propios
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-brand-text mt-2">
              Lo que he diseñado y programado
            </h2>
          </TransitionView>
          <TransitionView yOffset={15} delay={0.1}>
            <Button href="/proyectos" variant="minimal" showArrow>
              Ver todos los proyectos
            </Button>
          </TransitionView>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {ownSystems.map((item, idx) => (
            <TransitionView key={item.slug} yOffset={20} delay={idx * 0.05}>
              <Link
                href={`/proyectos/${item.slug}`}
                className="group flex flex-col justify-between h-full border border-brand-border hover:border-brand-dark/40 transition-colors bg-white/40"
              >
                <div>
                  <div className={`${item.accent} p-6 border-b border-brand-border/20 space-y-4`}>
                    <div className="flex justify-between items-center text-[10px] font-mono uppercase tracking-wider opacity-65">
                      <span>SISTEMA / {item.number}</span>
                      <span>{item.category}</span>
                    </div>
                    <h3 className="font-display text-2xl font-bold tracking-tight leading-none">
                      {item.name}.
                    </h3>
                  </div>
                  <div className="p-6 space-y-4">
                    <p className="text-sm text-brand-muted font-sans leading-relaxed text-pretty">
                      {item.summary}
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {item.tags.map((tag) => (
                        <span
                          key={tag}
                          className="text-[11px] font-mono px-2 py-0.5 bg-brand-dark/5 text-brand-dark"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-2 flex items-center justify-between text-xs font-display font-semibold text-brand-text">
                  <span>Ver arquitectura y detalles</span>
                  <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </Link>
            </TransitionView>
          ))}
        </div>
      </section>

      {/* Block 3: Mini-CV / Trajectory & Formation */}
      <section className="border-t border-brand-border pt-16 sm:pt-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          <div className="lg:col-span-4 space-y-6">
            <TransitionView yOffset={15}>
              <span className="font-display text-xs font-semibold uppercase tracking-widest text-brand-muted">
                03 / Trayectoria & Formación
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-brand-text mt-2 leading-tight">
                Recorrido académico y experiencia
              </h2>
              <p className="mt-4 text-sm text-brand-muted font-sans leading-relaxed">
                Formación universitaria en ADE combinada con movilidad internacional en Finlandia, certificación técnica normativa y dirección operativa en startup.
              </p>
            </TransitionView>
            <TransitionView yOffset={15} delay={0.1} className="flex flex-wrap gap-3">
              <Button href="/sobre-mi" variant="secondary" showArrow>
                Ver CV completo
              </Button>
              <a
                href="/cv-noe-hidalgo.pdf"
                download="CV-Noe-Hidalgo.pdf"
                className="inline-flex items-center gap-2 font-display text-sm font-medium tracking-tight transition-all duration-300 bg-brand-dark text-white px-5 py-3 hover:bg-brand-dark/90 rounded-none"
              >
                <Download className="w-4 h-4" />
                Descargar CV (PDF)
              </a>
            </TransitionView>
          </div>

          <div className="lg:col-span-8 space-y-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {timelineHighlights.map((item, idx) => (
                <TransitionView
                  key={item.title}
                  yOffset={20}
                  delay={idx * 0.05}
                  className="border border-brand-border p-6 space-y-2 bg-brand-dark/[0.015]"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs text-brand-muted">{item.period}</span>
                    <span className="text-[11px] font-display font-semibold px-2 py-0.5 bg-brand-dark/5 text-brand-dark">
                      {item.org}
                    </span>
                  </div>
                  <h3 className="font-display text-base font-bold text-brand-text pt-1">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-brand-muted font-sans leading-relaxed">
                    {item.detail}
                  </p>
                </TransitionView>
              ))}
            </div>

            {/* Languages Strip */}
            <TransitionView
              yOffset={15}
              className="border border-brand-border p-6"
            >
              <div className="space-y-1.5">
                <span className="font-mono text-[10px] uppercase tracking-widest text-brand-muted">
                  Idiomas
                </span>
                <p className="text-sm font-sans text-brand-text font-medium">
                  Español (Nativo) · Inglés B2 First (Cambridge) · Francés básico
                </p>
              </div>
            </TransitionView>
          </div>
        </div>
      </section>

      {/* Block 4: Core Capabilities */}
      <section className="border-t border-brand-border pt-16 sm:pt-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          <div className="lg:col-span-4 space-y-6">
            <TransitionView yOffset={15}>
              <span className="font-display text-xs font-semibold uppercase tracking-widest text-brand-muted">
                04 / Perfil Híbrido
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-brand-text mt-2 leading-tight">
                Áreas de impacto y capacidades
              </h2>
            </TransitionView>
            <TransitionView yOffset={15} delay={0.1}>
              <Button href="/capacidades" variant="minimal" showArrow>
                Ver desglose completo
              </Button>
            </TransitionView>
          </div>

          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-8">
            <TransitionView yOffset={20} delay={0.1} className="space-y-3">
              <h3 className="font-display text-lg font-bold tracking-tight text-brand-text">
                01 / Operaciones & Implantación
              </h3>
              <p className="text-brand-muted text-sm sm:text-base font-sans leading-relaxed text-pretty">
                Diagnóstico de cuellos de botella entre oficina, compras, comercial y almacén. Definición de KPIs, implantaciones llave en mano y estandarización de procesos internos.
              </p>
            </TransitionView>

            <TransitionView yOffset={20} delay={0.2} className="space-y-3">
              <h3 className="font-display text-lg font-bold tracking-tight text-brand-text">
                02 / Desarrollo de Negocio B2B
              </h3>
              <p className="text-brand-muted text-sm sm:text-base font-sans leading-relaxed text-pretty">
                Construcción de embudos comerciales y CRM, campañas de outbound B2B a dirección y gerencia, y elaboración de propuestas técnico-económicas orientadas a retorno medible.
              </p>
            </TransitionView>

            <TransitionView yOffset={20} delay={0.3} className="space-y-3">
              <h3 className="font-display text-lg font-bold tracking-tight text-brand-text">
                03 / Producto & Posicionamiento
              </h3>
              <p className="text-brand-muted text-sm sm:text-base font-sans leading-relaxed text-pretty">
                Definición de ICP, propuesta de valor y diferenciación competitiva. Dirección de materiales comerciales, dossieres, narrativa de producto y presencia en ecosistema emprendedor.
              </p>
            </TransitionView>

            <TransitionView yOffset={20} delay={0.4} className="space-y-3">
              <h3 className="font-display text-lg font-bold tracking-tight text-brand-text">
                04 / Tecnología, Web & Sistemas
              </h3>
              <p className="text-brand-muted text-sm sm:text-base font-sans leading-relaxed text-pretty">
                Capacidad técnica directa en Python, Next.js, TypeScript, FastAPI, integraciones CRM y despliegue en Linux/GCP para construir y validar sistemas propios de principio a fin.
              </p>
            </TransitionView>
          </div>
        </div>
      </section>

      {/* Block 5: Direct Contact CTA */}
      <section className="bg-brand-dark text-brand-bg p-8 sm:p-16 lg:p-20 relative overflow-hidden select-none">
        <div className="absolute inset-0 opacity-5 bg-[linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)] bg-[size:40px_40px]" />

        <div className="relative z-10 flex flex-col items-center text-center space-y-6 sm:space-y-8 max-w-2xl mx-auto">
          <TransitionView yOffset={20}>
            <span className="font-display text-xs font-semibold uppercase tracking-widest opacity-60">
              Contacto Directo
            </span>
          </TransitionView>

          <TransitionView yOffset={20} delay={0.1}>
            <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-white leading-tight">
              ¿Conectamos?
            </h2>
          </TransitionView>

          <TransitionView yOffset={20} delay={0.2}>
            <p className="text-sm sm:text-base opacity-75 font-sans leading-relaxed text-pretty">
              Abierto a conversar sobre oportunidades profesionales en operaciones, negocio y producto, así como con empresas, partners o inversores interesados en Deskly.
            </p>
          </TransitionView>

          <TransitionView yOffset={20} delay={0.3} className="pt-2 flex flex-wrap gap-4 justify-center items-center">
            <Button href="/contacto" variant="primary" className="bg-white text-brand-dark hover:bg-transparent hover:text-white border-white">
              Ir a Contacto
            </Button>
            <a
              href="mailto:noehidalgofernandez@gmail.com"
              className="inline-flex items-center gap-2 font-display text-sm font-medium px-5 py-3 border border-white/25 text-white hover:border-white transition-colors"
            >
              <Mail className="w-4 h-4" />
              noehidalgofernandez@gmail.com
            </a>
            <OpenChatButton variant="secondary" className="border-white/25 text-white hover:border-white hover:bg-white/10">
              Preguntar a mi IA
            </OpenChatButton>
          </TransitionView>
        </div>
      </section>
    </Container>
  );
}
