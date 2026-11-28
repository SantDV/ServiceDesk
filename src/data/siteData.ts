export interface ServiceItem {
  id: string;
  title: string;
  highlight: string;
  description: string;
  details: string[];
  iconName: "wrench" | "zap" | "sparkles" | "monitor" | "disc";
}

export interface ProductItem {
  id: string;
  name: string;
  category: "Equipos" | "Almacenamiento" | "Componentes" | "Periféricos";
  condition: "Nuevo" | "Usado Seleccionado";
  price: string;
  specs: string[];
  badge?: string;
  inStock: boolean;
  image: string;
}

export const WHATSAPP_NUMBER = "5493815398223";
export const WHATSAPP_DISPLAY = "+54 9 381 539-8223";

export function getWhatsAppUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export const SERVICES: ServiceItem[] = [
  {
    id: "reparacion",
    highlight: "REPARACIÓN",
    title: "de Hardware y Software",
    description:
      "Diagnóstico preciso y solución de fallas físicas o de sistema en PC de escritorio y notebooks.",
    details: [
      "Cambio de pantallas, teclados, bisagras y pines de carga",
      "Reemplazo y upgrade de discos SSD, memoria RAM y fuentes",
      "Solución de pantallazos azules, reinicios y errores de arranque",
    ],
    iconName: "wrench",
  },
  {
    id: "mantenimiento",
    highlight: "MANTENIMIENTO PREVENTIVO",
    title: "Para optimizar el rendimiento",
    description:
      "Hacemos que tu equipo vuelva a trabajar rápido, fresco y silencioso, alargando su vida útil.",
    details: [
      "Optimización de arranque y procesos en segundo plano",
      "Control de temperaturas para evitar sobrecalentamiento",
      "Chequeo de salud de disco sólido/rígido y memoria",
    ],
    iconName: "zap",
  },
  {
    id: "limpieza",
    highlight: "LIMPIEZA PROFUNDA",
    title: "Física e interna",
    description:
      "Eliminamos polvo, pelusa y residuos que obstruyen la ventilación y reducen el rendimiento.",
    details: [
      "Desarme cuidadoso y limpieza de coolers y disipadores",
      "Cambio de pasta térmica de alta conductividad",
      "Limpieza externa de gabinete, pantalla y teclado",
    ],
    iconName: "sparkles",
  },
  {
    id: "formateos",
    highlight: "FORMATEOS",
    title: "y reinstalación de sistemas operativos",
    description:
      "Instalación limpia, rápida y estable de Windows o Linux, cuidando tus archivos importantes.",
    details: [
      "Instalación de Windows 10 / Windows 11 optimizado",
      "Opción de backup (respaldo de fotos, documentos y datos)",
      "Particionado correcto y configuración lista para usar",
    ],
    iconName: "monitor",
  },
  {
    id: "instalacion",
    highlight: "INSTALACIÓN",
    title: "de Drivers, Programas y Antivirus",
    description:
      "Dejamos tu computadora completa con todas las herramientas que necesitás para estudiar, trabajar o jugar.",
    details: [
      "Drivers oficiales actualizados (video, audio, Wi-Fi, impresoras)",
      "Paquete de oficina, navegadores, lectores PDF y compresores",
      "Eliminación de virus/malware y protección activa",
    ],
    iconName: "disc",
  },
];

export const INITIAL_PRODUCTS: ProductItem[] = [
  {
    id: "ssd-480",
    name: "Disco Sólido SSD 480GB SATA III",
    category: "Almacenamiento",
    condition: "Nuevo",
    price: "Consultar precio",
    specs: [
      "Velocidad hasta 10x más rápida que un disco mecánico",
      "Ideal para revivir notebooks o PC lentas",
      "Opción de compra con instalación y sistema incluido",
    ],
    badge: "Ideal Upgrade",
    inStock: true,
    image:
      "https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "ram-ddr4-8gb",
    name: "Memoria RAM 8GB DDR4 3200MHz",
    category: "Componentes",
    condition: "Nuevo",
    price: "Consultar precio",
    specs: [
      "Disponible para PC de escritorio (DIMM) o Notebook (SODIMM)",
      "Mejora inmediata en multitarea y fluidez",
      "Garantía escrita y prueba de compatibilidad sin cargo",
    ],
    inStock: true,
    image:
      "https://images.unsplash.com/photo-1562976540-1502c2145186?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "notebook-usada-i5",
    name: "Notebook Intel Core i5 / 8GB RAM / SSD 256GB",
    category: "Equipos",
    condition: "Usado Seleccionado",
    price: "Consultar stock",
    specs: [
      "Mantenimiento completo recién hecho y pasta térmica nueva",
      "Windows 11 + programas básicos listos para usar",
      "Revisada al 100% por nuestro servicio técnico con garantía",
    ],
    badge: "Testeado con Garantía",
    inStock: true,
    image:
      "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "pc-oficina-usada",
    name: "PC Completa para Estudio / Negocio (SSD + 8GB)",
    category: "Equipos",
    condition: "Usado Seleccionado",
    price: "Consultar stock",
    specs: [
      "Equipo ágil para navegación, facturación, Office y clases",
      "Limpieza profunda y sistema operativo recién instalado",
      "Excelente relación precio/rendimiento con garantía",
    ],
    inStock: true,
    image:
      "https://images.unsplash.com/photo-1593640408182-31c70c8268f5?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "cargador-cooler",
    name: "Cargadores para Notebook y Fuentes ATX",
    category: "Periféricos",
    condition: "Nuevo",
    price: "Consultar modelo",
    specs: [
      "Repuestos para las principales marcas (HP, Lenovo, Dell, Asus, Acer)",
      "Fuentes para PC de escritorio certificadas y estándar",
      "Verificamos el voltaje y ficha exacta de tu equipo",
    ],
    inStock: true,
    image:
      "https://images.unsplash.com/photo-1587202372775-e229f172b9d7?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "hdd-usado-1tb",
    name: "Disco Rígido 1TB p/ Almacenamiento (Salud 100%)",
    category: "Almacenamiento",
    condition: "Usado Seleccionado",
    price: "Consultar stock",
    specs: [
      "Verificado con CrystalDiskInfo al 100% sin sectores dañados",
      "Ideal para guardar backups, fotos, juegos o archivos pesados",
      "Se entrega probado y formateado",
    ],
    inStock: true,
    image:
      "https://images.unsplash.com/photo-1531492746076-161ca9bcad58?auto=format&fit=crop&w=800&q=80",
  },
];
