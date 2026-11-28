"use client";

import React, { useState } from "react";
import {
  Wrench,
  Zap,
  Sparkles,
  Monitor,
  Disc,
  Check,
  ShieldCheck,
  Clock,
  BadgeDollarSign,
  MessageCircle,
  MapPin,
  Cpu,
  Laptop,
  ArrowRight,
  ChevronRight,
  Phone,
  Truck,
  Menu,
  X,
} from "lucide-react";
import {
  SERVICES,
  INITIAL_PRODUCTS,
  WHATSAPP_DISPLAY,
  getWhatsAppUrl,
  ServiceItem,
} from "@/data/siteData";

function ServiceIcon({ name }: { name: ServiceItem["iconName"] }) {
  switch (name) {
    case "wrench":
      return <Wrench className="w-5 h-5 text-[#0284C7]" />;
    case "zap":
      return <Zap className="w-5 h-5 text-[#EA580C]" />;
    case "sparkles":
      return <Sparkles className="w-5 h-5 text-[#0284C7]" />;
    case "monitor":
      return <Monitor className="w-5 h-5 text-[#0284C7]" />;
    case "disc":
      return <Disc className="w-5 h-5 text-[#0284C7]" />;
  }
}

const QUICK_OPTIONS = [
  {
    label: "Mi PC o Notebook está muy lenta",
    sub: "Optimización, limpieza o instalación de disco SSD",
    msg: "¡Hola ServiceDesk! Mi computadora está muy lenta y quería consultar para optimizarla o ponerle un disco SSD.",
  },
  {
    label: "Necesito limpieza y cambio de pasta térmica",
    sub: "Mantenimiento físico interno para bajar temperaturas",
    msg: "¡Hola ServiceDesk! Quería consultar por una limpieza física interna y mantenimiento para mi equipo.",
  },
  {
    label: "Formateo e instalación de Windows / Programas",
    sub: "Sistema operativo limpio, drivers y backup de archivos",
    msg: "¡Hola ServiceDesk! Necesito formatear mi equipo e instalar Windows y programas.",
  },
  {
    label: "Coordinar retiro de mi equipo a domicilio",
    sub: "Consultá cobertura puerta a puerta en tu zona",
    msg: "¡Hola ServiceDesk! Quería consultar disponibilidad de retiro y entrega a domicilio en mi zona para revisar mi equipo.",
  },
  {
    label: "Busco comprar un componente o equipo",
    sub: "Hardware nuevo en caja y equipos usados seleccionados",
    msg: "¡Hola ServiceDesk! Quería consultar qué componentes o equipos nuevos y usados tienen disponibles.",
  },
];

export default function HomePage() {
  const [filterCondition, setFilterCondition] = useState<
    "Todos" | "Nuevo" | "Usado Seleccionado"
  >("Todos");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const filteredProducts = INITIAL_PRODUCTS.filter((p) =>
    filterCondition === "Todos" ? true : p.condition === filterCondition
  );

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-[#0F172A]">
      {/* Compact Top Info Strip */}
      <div className="bg-[#0B192C] text-slate-200 text-xs border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex flex-col sm:flex-row items-center justify-between gap-1.5">
          <div className="flex items-center gap-2 text-center sm:text-left">
            <Truck className="w-3.5 h-3.5 text-[#F97316] shrink-0" />
            <span>
              <strong className="text-white">Logística a domicilio:</strong>{" "}
              Retiro y entrega de equipos puerta a puerta según zona del
              cliente.
            </span>
          </div>
          <div className="flex items-center gap-4">
            <span className="hidden md:inline text-slate-400">
              San Miguel de Tucumán y alrededores
            </span>
            <a
              href={getWhatsAppUrl(
                "¡Hola ServiceDesk! Quería consultar si mi zona cuenta con servicio de retiro y entrega a domicilio."
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#38BDF8] hover:text-white font-semibold transition-colors"
            >
              Consultar mi zona →
            </a>
          </div>
        </div>
      </div>

      {/* Main Header - Clean, compact, professional */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200/90">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-[72px] flex items-center justify-between">
          {/* Brand Logo */}
          <a href="#" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-lg bg-[#0B192C] flex items-center justify-center relative shrink-0">
              <Laptop className="w-5 h-5 text-[#38BDF8]" />
              <span className="absolute -bottom-1 -right-1 w-3.5 h-3.5 rounded-full bg-[#F97316] border-2 border-white" />
            </div>
            <div>
              <span className="text-xl sm:text-2xl font-extrabold tracking-tight text-[#0B192C]">
                Service<span className="text-[#0284C7]">Desk</span>
              </span>
              <span className="block text-[10px] uppercase tracking-wider text-slate-500 font-semibold -mt-1">
                Soporte Técnico &amp; Hardware
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8 text-sm font-semibold text-slate-600">
            <a
              href="#servicios"
              className="hover:text-[#0284C7] transition-colors"
            >
              Servicios
            </a>
            <a
              href="#retiro-domicilio"
              className="hover:text-[#0284C7] transition-colors"
            >
              Retiro a Domicilio
            </a>
            <a
              href="#catalogo"
              className="hover:text-[#0284C7] transition-colors flex items-center gap-2"
            >
              <span>Equipos y Repuestos</span>
              <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-sky-50 text-[#0284C7] border border-sky-200">
                Nuevos y Usados
              </span>
            </a>
            <a
              href="#como-trabajamos"
              className="hover:text-[#0284C7] transition-colors"
            >
              Cómo Trabajamos
            </a>
            <a
              href="#contacto"
              className="hover:text-[#0284C7] transition-colors"
            >
              Contacto
            </a>
          </nav>

          {/* Header WhatsApp Action */}
          <div className="hidden sm:flex items-center gap-3">
            <a
              href={getWhatsAppUrl(
                "¡Hola ServiceDesk! Quería hacer una consulta por soporte técnico / productos."
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#0B192C] hover:bg-[#0284C7] text-white font-bold text-xs sm:text-sm transition-colors"
            >
              <MessageCircle className="w-4 h-4 text-[#22C55E] fill-[#22C55E]" />
              <span>{WHATSAPP_DISPLAY}</span>
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Abrir menú"
            className="lg:hidden p-2 rounded-lg text-slate-700 hover:bg-slate-100"
          >
            {mobileMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-white border-t border-slate-200 px-4 pt-3 pb-5 space-y-3 shadow-lg">
            <nav className="flex flex-col divide-y divide-slate-100 text-sm font-semibold text-slate-800">
              <a
                href="#servicios"
                onClick={() => setMobileMenuOpen(false)}
                className="py-2.5 hover:text-[#0284C7]"
              >
                Servicios Técnicos
              </a>
              <a
                href="#retiro-domicilio"
                onClick={() => setMobileMenuOpen(false)}
                className="py-2.5 hover:text-[#0284C7]"
              >
                Retiro y Entrega a Domicilio
              </a>
              <a
                href="#catalogo"
                onClick={() => setMobileMenuOpen(false)}
                className="py-2.5 flex items-center justify-between hover:text-[#0284C7]"
              >
                <span>Equipos y Repuestos</span>
                <span className="text-xs font-bold text-[#0284C7]">
                  Nuevos / Usados
                </span>
              </a>
              <a
                href="#como-trabajamos"
                onClick={() => setMobileMenuOpen(false)}
                className="py-2.5 hover:text-[#0284C7]"
              >
                Cómo Trabajamos
              </a>
              <a
                href="#contacto"
                onClick={() => setMobileMenuOpen(false)}
                className="py-2.5 hover:text-[#0284C7]"
              >
                Contacto
              </a>
            </nav>
            <a
              href={getWhatsAppUrl(
                "¡Hola ServiceDesk! Quería hacer una consulta por soporte técnico / productos."
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-lg bg-[#0B192C] text-white font-bold text-sm"
            >
              <MessageCircle className="w-4 h-4 text-[#22C55E] fill-[#22C55E]" />
              WhatsApp: {WHATSAPP_DISPLAY}
            </a>
          </div>
        )}
      </header>

      <main className="flex-1">
        {/* HERO SECTION */}
        <section className="bg-white border-b border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-12 lg:pt-14 lg:pb-16">
            <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              {/* Left Column: Commercial Pitch & Photography */}
              <div className="lg:col-span-7 space-y-6">
                <div className="flex items-center gap-2.5 text-xs font-bold uppercase tracking-wider text-[#0284C7]">
                  <span className="w-2 h-2 rounded-full bg-[#F97316]" />
                  <span>Soporte Técnico &amp; Reparación de Computadoras</span>
                </div>

                <h1 className="text-3xl sm:text-5xl font-extrabold text-[#0B192C] tracking-tight leading-[1.12]">
                  ¿Tu PC o laptop falla o está lenta?{" "}
                  <span className="text-[#0284C7]">
                    Nosotros la dejamos como nueva.
                  </span>
                </h1>

                <p className="text-slate-600 text-base sm:text-lg leading-relaxed max-w-2xl">
                  Soluciones rápidas, prolijas y con garantía para tu notebook o
                  PC de escritorio. Contamos con{" "}
                  <strong className="text-[#0F172A] font-semibold">
                    diagnóstico sin cargo
                  </strong>
                  , opción de{" "}
                  <strong className="text-[#0F172A] font-semibold">
                    retiro y entrega a domicilio según tu zona
                  </strong>{" "}
                  y venta de componentes y equipos nuevos y usados testeados.
                </p>

                {/* Primary & Secondary Action Buttons */}
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-1">
                  <a
                    href={getWhatsAppUrl(
                      "¡Hola ServiceDesk! Mi PC/Notebook tiene un problema y quería pedir un presupuesto sin cargo."
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-lg bg-[#0284C7] hover:bg-[#0369A1] text-white font-bold text-sm sm:text-base shadow-sm transition-colors"
                  >
                    <MessageCircle className="w-5 h-5" />
                    Solicitar Presupuesto Sin Cargo
                  </a>
                  <a
                    href="#catalogo"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-slate-100 hover:bg-slate-200/80 text-[#0B192C] font-bold text-sm sm:text-base transition-colors"
                  >
                    <span>Ver Equipos y Repuestos</span>
                    <ArrowRight className="w-4 h-4 text-[#0284C7]" />
                  </a>
                </div>

                {/* Integrated Visual Banner with Real Technical Photography */}
                <div className="pt-3">
                  <div className="relative rounded-xl overflow-hidden border border-slate-200 bg-[#0B192C] grid sm:grid-cols-12">
                    <div className="sm:col-span-5 h-44 sm:h-auto relative">
                      <img
                        src="https://images.unsplash.com/photo-1588702547919-26089e690ecc?auto=format&fit=crop&w=800&q=80"
                        alt="Servicio técnico profesional de notebooks y PC"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="sm:col-span-7 p-5 flex flex-col justify-center text-white">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-[#38BDF8] mb-1">
                        Taller Especializado en Tucumán
                      </span>
                      <p className="text-sm sm:text-base font-bold leading-snug">
                        Reparación multimarca, limpieza térmica y actualización
                        de rendimiento con repuestos de primera línea.
                      </p>
                      <div className="mt-3 pt-3 border-t border-slate-800 flex items-center justify-between text-xs text-slate-300">
                        <span>Atención directa con el técnico</span>
                        <span className="text-[#22C55E] font-semibold">
                          ● Respuesta rápida
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Column: Integrated Quick Diagnostic Assistant */}
              <div className="lg:col-span-5">
                <div className="rounded-xl bg-[#F8FAFC] border border-slate-200/90 overflow-hidden">
                  <div className="bg-[#0B192C] px-6 py-5 text-white flex items-center justify-between">
                    <div>
                      <span className="text-[11px] font-bold uppercase tracking-wider text-[#F97316]">
                        Consulta Directa por WhatsApp
                      </span>
                      <h2 className="text-lg font-bold mt-0.5">
                        ¿Qué necesita hoy tu equipo?
                      </h2>
                    </div>
                    <Cpu className="w-6 h-6 text-[#38BDF8] shrink-0" />
                  </div>

                  <div className="p-4 sm:p-5 divide-y divide-slate-200/80">
                    {QUICK_OPTIONS.map((item, idx) => (
                      <a
                        key={idx}
                        href={getWhatsAppUrl(item.msg)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group py-3 first:pt-1 last:pb-1 flex items-center justify-between gap-3 hover:text-[#0284C7] transition-colors"
                      >
                        <div>
                          <p className="text-sm font-bold text-[#0B192C] group-hover:text-[#0284C7] transition-colors">
                            {item.label}
                          </p>
                          <p className="text-xs text-slate-500 mt-0.5">
                            {item.sub}
                          </p>
                        </div>
                        <span className="w-8 h-8 rounded-lg bg-white border border-slate-200 group-hover:border-[#0284C7] group-hover:bg-[#0284C7] group-hover:text-white flex items-center justify-center shrink-0 transition-colors">
                          <ChevronRight className="w-4 h-4" />
                        </span>
                      </a>
                    ))}
                  </div>

                  <div className="bg-slate-100/80 px-6 py-3.5 border-t border-slate-200 flex items-center justify-between text-xs text-slate-600">
                    <span className="flex items-center gap-1.5 font-medium">
                      <Phone className="w-3.5 h-3.5 text-[#0284C7]" />
                      Línea directa:{" "}
                      <strong className="text-[#0B192C]">
                        {WHATSAPP_DISPLAY}
                      </strong>
                    </span>
                    <span className="text-emerald-700 font-bold">
                      Sin cargo
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* BENEFITS STRIP (No repetitive cards - clean horizontal bar) */}
          <div className="bg-[#0B192C] text-white border-t border-slate-800">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-0 lg:divide-x lg:divide-slate-800">
                <div className="flex items-start gap-3.5 lg:pr-6">
                  <BadgeDollarSign className="w-6 h-6 text-[#F97316] shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-bold text-sm text-white">
                      Presupuestos sin cargo
                    </h3>
                    <p className="text-xs text-slate-300 mt-0.5 leading-relaxed">
                      Revisamos tu PC o notebook y te informamos el costo exacto
                      antes de reparar.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 lg:px-6">
                  <ShieldCheck className="w-6 h-6 text-[#38BDF8] shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-bold text-sm text-white">
                      Trabajos garantizados
                    </h3>
                    <p className="text-xs text-slate-300 mt-0.5 leading-relaxed">
                      Reparaciones prolijas, componentes probados y total
                      cuidado de tus archivos.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 lg:px-6">
                  <Clock className="w-6 h-6 text-[#38BDF8] shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-bold text-sm text-white">
                      Rápido y confiable
                    </h3>
                    <p className="text-xs text-slate-300 mt-0.5 leading-relaxed">
                      Comunicación clara en todo momento para que recuperes tu
                      equipo cuanto antes.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5 lg:pl-6">
                  <Truck className="w-6 h-6 text-[#F97316] shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-bold text-sm text-white">
                      Retiro y entrega a domicilio
                    </h3>
                    <p className="text-xs text-slate-300 mt-0.5 leading-relaxed">
                      Coordinamos el retiro y devolución puerta a puerta según
                      tu zona.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SERVICES SECTION (#servicios) */}
        <section id="servicios" className="py-16 lg:py-24 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            {/* Section Heading */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-slate-200">
              <div className="max-w-2xl">
                <span className="text-xs font-bold uppercase tracking-wider text-[#0284C7]">
                  Servicio Técnico Especializado
                </span>
                <h2 className="text-2xl sm:text-4xl font-extrabold text-[#0B192C] mt-1.5 tracking-tight">
                  Soluciones integrales de Hardware y Software
                </h2>
              </div>
              <p className="text-sm text-slate-600 max-w-md">
                Atendemos notebooks de todas las marcas y computadoras de
                escritorio para uso familiar, estudio, oficina, diseño o gaming.
              </p>
            </div>

            {/* Services Layout: Clean architectural grid + visual workshop block */}
            <div className="mt-10 grid md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-10">
              {SERVICES.map((service) => (
                <div
                  key={service.id}
                  className="flex flex-col justify-between bg-white rounded-xl border border-slate-200/90 p-6 hover:border-[#0284C7] transition-colors"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3 pb-4 mb-4 border-b border-slate-100">
                      <div>
                        <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#0284C7] block">
                          {service.highlight}
                        </span>
                        <h3 className="text-lg font-bold text-[#0B192C] leading-snug">
                          {service.title}
                        </h3>
                      </div>
                      <div className="w-10 h-10 rounded-lg bg-slate-50 border border-slate-200/80 flex items-center justify-center shrink-0">
                        <ServiceIcon name={service.iconName} />
                      </div>
                    </div>

                    <p className="text-sm text-slate-600 mb-4 leading-relaxed">
                      {service.description}
                    </p>

                    <ul className="space-y-2 mb-6">
                      {service.details.map((detail, i) => (
                        <li
                          key={i}
                          className="flex items-start gap-2.5 text-xs text-slate-700"
                        >
                          <Check className="w-4 h-4 text-[#0284C7] shrink-0 mt-0.5" />
                          <span>{detail}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <a
                    href={getWhatsAppUrl(
                      `¡Hola ServiceDesk! Quería consultar por el servicio de ${service.highlight} ${service.title}.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-between w-full pt-3 border-t border-slate-100 text-xs font-bold text-[#0B192C] hover:text-[#0284C7] transition-colors"
                  >
                    <span>Consultar por este servicio</span>
                    <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
              ))}

              {/* 6th Slot: Visual Diagnostic Feature with Real Hardware Image */}
              <div className="rounded-xl overflow-hidden bg-[#0B192C] text-white flex flex-col justify-between border border-slate-800">
                <div className="relative h-44">
                  <img
                    src="https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?auto=format&fit=crop&w=800&q=80"
                    alt="Diagnóstico de hardware y procesadores"
                    className="w-full h-full object-cover opacity-80"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B192C] via-[#0B192C]/40 to-transparent" />
                  <span className="absolute bottom-3 left-5 text-[11px] font-bold uppercase tracking-wider text-[#F97316]">
                    Diagnóstico sin cargo
                  </span>
                </div>

                <div className="p-6 pt-3 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-lg font-bold text-white mb-2">
                      ¿No estás seguro de cuál es la falla?
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-5">
                      Revisamos tu computadora sin costo de presupuesto y te
                      explicamos en lenguaje claro qué tiene y cuáles son las
                      opciones más convenientes.
                    </p>
                  </div>

                  <a
                    href={getWhatsAppUrl(
                      "¡Hola ServiceDesk! No estoy seguro de qué falla tiene mi computadora y quería coordinar para que la revisen (presupuesto sin cargo)."
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-lg bg-[#F97316] hover:bg-[#EA580C] text-white font-bold text-xs uppercase tracking-wider transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                    Hablar con un Técnico
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* PICKUP & DELIVERY SECTION (#retiro-domicilio) */}
        <section
          id="retiro-domicilio"
          className="bg-white border-y border-slate-200 py-16 lg:py-20 px-4 sm:px-6 lg:px-8"
        >
          <div className="max-w-7xl mx-auto">
            <div className="grid lg:grid-cols-12 gap-10 items-center">
              {/* Left Image & Context */}
              <div className="lg:col-span-5">
                <div className="relative rounded-xl overflow-hidden border border-slate-200">
                  <img
                    src="https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=900&q=80"
                    alt="Mantenimiento interno de notebook en laboratorio"
                    className="w-full h-72 sm:h-80 object-cover"
                  />
                  <div className="bg-[#0B192C] p-4 text-white flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <MapPin className="w-4 h-4 text-[#F97316] shrink-0" />
                      <span className="text-xs font-semibold">
                        Logística puerta a puerta según tu zona
                      </span>
                    </div>
                    <span className="text-[11px] text-[#38BDF8] font-bold">
                      Tucumán
                    </span>
                  </div>
                </div>
              </div>

              {/* Right Content & Steps */}
              <div className="lg:col-span-7 space-y-6">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-[#EA580C]">
                    Comodidad y Seguridad
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B192C] mt-1 tracking-tight">
                    Servicio de Retiro y Entrega de Equipos a Domicilio
                  </h2>
                  <p className="text-slate-600 text-sm sm:text-base mt-3 leading-relaxed">
                    Si no contás con tiempo o movilidad para acercar tu
                    computadora, coordinamos el{" "}
                    <strong className="text-[#0F172A]">
                      retiro y posterior entrega en tu domicilio o lugar de
                      trabajo
                    </strong>{" "}
                    (sujeto a zona de cobertura).
                  </p>
                </div>

                {/* 3 Steps in clean horizontal list */}
                <div className="grid sm:grid-cols-3 gap-6 pt-2 border-t border-slate-200">
                  <div>
                    <span className="text-xs font-extrabold text-[#0284C7]">
                      01. Coordinación
                    </span>
                    <h3 className="font-bold text-sm text-[#0B192C] mt-1">
                      Consultás tu zona
                    </h3>
                    <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                      Nos indicás tu barrio o localidad por WhatsApp y pactamos
                      día y horario de retiro.
                    </p>
                  </div>

                  <div>
                    <span className="text-xs font-extrabold text-[#0284C7]">
                      02. Diagnóstico
                    </span>
                    <h3 className="font-bold text-sm text-[#0B192C] mt-1">
                      Revisión en taller
                    </h3>
                    <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                      Trasladamos el equipo con cuidado, lo evaluamos y te
                      enviamos el presupuesto sin cargo.
                    </p>
                  </div>

                  <div>
                    <span className="text-xs font-extrabold text-[#0284C7]">
                      03. Devolución
                    </span>
                    <h3 className="font-bold text-sm text-[#0B192C] mt-1">
                      Entrega lista para usar
                    </h3>
                    <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                      Una vez finalizado y probado el trabajo, te llevamos el
                      equipo de regreso a tu puerta.
                    </p>
                  </div>
                </div>

                <div className="pt-2">
                  <a
                    href={getWhatsAppUrl(
                      "¡Hola ServiceDesk! Quería consultar por el servicio de retiro y entrega de equipos a domicilio en mi zona."
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2.5 px-6 py-3 rounded-lg bg-[#0B192C] hover:bg-[#0284C7] text-white font-bold text-sm transition-colors"
                  >
                    <Truck className="w-4 h-4 text-[#F97316]" />
                    Consultar Cobertura en mi Zona
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* STORE / CATALOG SECTION (#catalogo) - High prominence with product photos */}
        <section id="catalogo" className="py-16 lg:py-24 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            {/* Header & Filter Tabs */}
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-slate-200">
              <div className="max-w-2xl">
                <span className="text-xs font-bold uppercase tracking-wider text-[#EA580C]">
                  Venta de Hardware &amp; Equipos
                </span>
                <h2 className="text-2xl sm:text-4xl font-extrabold text-[#0B192C] mt-1.5 tracking-tight">
                  Componentes y Equipos:{" "}
                  <span className="text-[#0284C7]">Nuevos</span> y{" "}
                  <span className="underline decoration-[#F97316] decoration-2 underline-offset-4">
                    Usados Seleccionados
                  </span>
                </h2>
                <p className="text-slate-600 text-sm sm:text-base mt-2">
                  Además de reparar, ofrecemos repuestos nuevos en caja y
                  computadoras o componentes usados verificados al 100% en
                  nuestro laboratorio con garantía de funcionamiento.
                </p>
              </div>

              {/* Clean Segmented Filter */}
              <div className="inline-flex p-1 rounded-lg bg-slate-200/75 self-start">
                {(["Todos", "Nuevo", "Usado Seleccionado"] as const).map(
                  (tab) => (
                    <button
                      key={tab}
                      type="button"
                      onClick={() => setFilterCondition(tab)}
                      className={`px-4 py-2 rounded-md text-xs sm:text-sm font-bold transition-all ${
                        filterCondition === tab
                          ? "bg-[#0B192C] text-white shadow-sm"
                          : "text-slate-600 hover:text-[#0B192C]"
                      }`}
                    >
                      {tab === "Todos"
                        ? "Todos"
                        : tab === "Nuevo"
                        ? "Nuevos en Caja"
                        : "Usados Testeados"}
                    </button>
                  )
                )}
              </div>
            </div>

            {/* Product Grid with Real Hardware Images */}
            <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-7">
              {filteredProducts.map((product) => {
                const isNew = product.condition === "Nuevo";
                return (
                  <div
                    key={product.id}
                    className="group bg-white rounded-xl border border-slate-200 overflow-hidden flex flex-col justify-between hover:border-[#0284C7] transition-all"
                  >
                    <div>
                      {/* Product Image Header */}
                      <div className="relative h-48 bg-slate-100 overflow-hidden border-b border-slate-100">
                        <img
                          src={product.image}
                          alt={product.name}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                        <div className="absolute top-3 left-3 flex items-center gap-2">
                          <span
                            className={`px-2.5 py-1 rounded text-[11px] font-extrabold uppercase tracking-wide shadow-sm ${
                              isNew
                                ? "bg-[#0284C7] text-white"
                                : "bg-[#0B192C] text-white"
                            }`}
                          >
                            {product.condition}
                          </span>
                        </div>
                        <span className="absolute bottom-2.5 right-3 px-2.5 py-0.5 rounded bg-white/95 text-[#0B192C] text-[11px] font-bold">
                          {product.category}
                        </span>
                      </div>

                      {/* Product Content */}
                      <div className="p-5 pb-3">
                        {product.badge && (
                          <span className="text-[11px] font-bold text-[#EA580C] uppercase tracking-wider block mb-1">
                            ★ {product.badge}
                          </span>
                        )}
                        <h3 className="text-base sm:text-lg font-bold text-[#0B192C] leading-snug">
                          {product.name}
                        </h3>

                        <ul className="space-y-1.5 mt-3.5">
                          {product.specs.map((spec, idx) => (
                            <li
                              key={idx}
                              className="flex items-start gap-2 text-xs text-slate-600 leading-relaxed"
                            >
                              <span className="text-[#0284C7] font-bold">•</span>
                              <span>{spec}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    {/* Product Action Footer */}
                    <div className="px-5 py-4 mt-2 bg-slate-50/70 border-t border-slate-100 flex items-center justify-between gap-3">
                      <div>
                        <span className="block text-[10px] uppercase tracking-wider text-slate-400 font-semibold">
                          Disponibilidad
                        </span>
                        <span className="text-sm font-extrabold text-[#0B192C]">
                          {product.price}
                        </span>
                      </div>

                      <a
                        href={getWhatsAppUrl(
                          `¡Hola ServiceDesk! Me interesa consultar precio y disponibilidad de: ${product.name} (${product.condition}).`
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#0284C7] hover:bg-[#0B192C] text-white font-bold text-xs transition-colors"
                      >
                        <MessageCircle className="w-3.5 h-3.5" />
                        Consultar
                      </a>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Custom Order / Upgrade Banner */}
            <div className="mt-10 rounded-xl bg-[#0B192C] text-white p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="space-y-1 text-center md:text-left">
                <h3 className="text-lg sm:text-xl font-bold">
                  ¿Buscás un repuesto específico o querés actualizar tu PC?
                </h3>
                <p className="text-xs sm:text-sm text-slate-300">
                  Conseguimos discos SSD, memorias RAM, cargadores de notebook,
                  baterías, fuentes y equipos a pedido según tu presupuesto.
                </p>
              </div>
              <a
                href={getWhatsAppUrl(
                  "¡Hola ServiceDesk! Estoy buscando un componente/equipo en particular y quería consultarles disponibilidad."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="shrink-0 inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#F97316] hover:bg-[#EA580C] text-white font-bold text-xs sm:text-sm transition-colors"
              >
                <span>Consultar por otro producto</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </section>

        {/* HOW WE WORK & FAQ SECTION (#como-trabajamos) */}
        <section
          id="como-trabajamos"
          className="py-16 lg:py-20 px-4 sm:px-6 lg:px-8 bg-white border-t border-slate-200"
        >
          <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-12">
            {/* Left: 3 Steps */}
            <div className="lg:col-span-6 space-y-6">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#0284C7]">
                  Proceso Claro y Transparente
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0B192C] mt-1 tracking-tight">
                  ¿Cómo trabajamos en ServiceDesk?
                </h2>
              </div>

              <div className="divide-y divide-slate-200 border-t border-slate-200">
                {[
                  {
                    step: "01",
                    title: "Contacto y Recepción",
                    desc: "Escribinos por WhatsApp contándonos qué falla tiene tu equipo. Podés acercarlo o coordinar nuestro servicio de retiro a domicilio según tu zona.",
                  },
                  {
                    step: "02",
                    title: "Diagnóstico y Presupuesto Sin Cargo",
                    desc: "Evaluamos el equipo a fondo y te informamos el diagnóstico detallado junto con el presupuesto sin ningún compromiso.",
                  },
                  {
                    step: "03",
                    title: "Reparación y Entrega con Garantía",
                    desc: "Una vez aprobado, realizamos el trabajo de forma prolija y te entregamos el equipo funcionando como nuevo y con garantía.",
                  },
                ].map((item) => (
                  <div key={item.step} className="py-5 flex gap-4">
                    <span className="text-base font-extrabold text-[#0284C7] shrink-0 pt-0.5">
                      {item.step}.
                    </span>
                    <div>
                      <h3 className="text-base font-bold text-[#0B192C]">
                        {item.title}
                      </h3>
                      <p className="text-sm text-slate-600 mt-1 leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: Frequent Questions */}
            <div className="lg:col-span-6 space-y-6">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#EA580C]">
                  Preguntas Frecuentes
                </span>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-[#0B192C] mt-1 tracking-tight">
                  Respaldo de archivos y mejoras
                </h3>
              </div>

              <div className="divide-y divide-slate-200 border-t border-slate-200">
                <div className="py-5">
                  <h4 className="font-bold text-[#0B192C] text-base">
                    ¿Pierdo mis fotos o archivos al reparar o formatear?
                  </h4>
                  <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">
                    No. Si necesitás formatear tu computadora, realizamos
                    previamente un{" "}
                    <strong className="text-[#0F172A]">
                      respaldo (backup)
                    </strong>{" "}
                    de tus documentos, fotos y carpetas importantes antes de
                    reinstalar el sistema.
                  </p>
                </div>

                <div className="py-5">
                  <h4 className="font-bold text-[#0B192C] text-base">
                    ¿Vale la pena actualizar una notebook de hace algunos años?
                  </h4>
                  <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">
                    ¡En la mayoría de los casos sí! Reemplazar un disco mecánico
                    por un{" "}
                    <strong className="text-[#0F172A]">disco sólido SSD</strong>{" "}
                    sumado a una limpieza profunda multiplica la velocidad de
                    encendido y uso diario por una fracción de lo que cuesta un
                    equipo nuevo.
                  </p>
                </div>

                <div className="py-5">
                  <h4 className="font-bold text-[#0B192C] text-base">
                    ¿Cómo funciona el retiro y entrega a domicilio?
                  </h4>
                  <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">
                    Consultanos indicando tu barrio o zona. Coordinamos una
                    franja horaria cómoda para retirar tu PC o notebook y, una
                    vez finalizado el servicio técnico, te la llevamos de
                    regreso a tu domicilio.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CONTACT SECTION (#contacto) */}
        <section
          id="contacto"
          className="py-16 lg:py-20 px-4 sm:px-6 lg:px-8 bg-[#F8FAFC] border-t border-slate-200"
        >
          <div className="max-w-7xl mx-auto">
            <div className="rounded-2xl bg-[#0B192C] text-white p-8 sm:p-12 lg:p-14 grid lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7 space-y-3">
                <span className="text-xs font-bold uppercase tracking-wider text-[#38BDF8]">
                  Atención en Tucumán • Retiro y Entrega según Zona
                </span>
                <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight leading-tight">
                  ¿Listo para dejar tu computadora como nueva?
                </h2>
                <p className="text-slate-300 text-sm sm:text-base max-w-xl leading-relaxed">
                  Escribinos ahora mismo por WhatsApp. Te respondemos rápido
                  para asesorarte, presupuestar sin cargo o coordinar el retiro
                  de tu equipo.
                </p>
              </div>

              <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-col items-stretch sm:items-center lg:items-end gap-3">
                <a
                  href={getWhatsAppUrl(
                    "¡Hola ServiceDesk! Vi su página web y quería hacerles una consulta."
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-3 px-7 py-4 rounded-xl bg-[#22C55E] hover:bg-[#16A34A] text-slate-950 font-extrabold text-base transition-colors"
                >
                  <MessageCircle className="w-5 h-5 fill-slate-950" />
                  <span>WhatsApp: {WHATSAPP_DISPLAY}</span>
                </a>
                <span className="text-xs text-slate-400 text-center lg:text-right">
                  Presupuestos sin cargo • Trabajos garantizados • Hardware
                  nuevo y usado
                </span>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200 py-8 px-4 sm:px-6 lg:px-8 text-xs text-slate-500">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <div className="w-6 h-6 rounded bg-[#0B192C] flex items-center justify-center">
              <Laptop className="w-3.5 h-3.5 text-[#38BDF8]" />
            </div>
            <span className="font-bold text-[#0B192C]">ServiceDesk</span>
            <span>— Soporte Técnico &amp; Reparación de Computadoras</span>
          </div>
          <div>
            WhatsApp:{" "}
            <a
              href={getWhatsAppUrl("¡Hola ServiceDesk!")}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#0284C7] hover:underline font-bold"
            >
              {WHATSAPP_DISPLAY}
            </a>{" "}
            • Tucumán, Argentina
          </div>
        </div>
      </footer>
    </div>
  );
}
