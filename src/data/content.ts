import {
  Activity,
  Bell,
  CalendarClock,
  ClipboardList,
  HeartHandshake,
  History,
  Home,
  MessageCircle,
  Mic,
  PhoneCall,
  ShieldCheck,
  Stethoscope,
  Users,
  Watch,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

export type IconItem = {
  title: string;
  description: string;
  icon: LucideIcon;
  tag?: string;
};

export const badges = [
  "IA por voz",
  "Adultos mayores",
  "Familias",
  "Cuidado preventivo",
  "Piloto próximamente",
];

export const problems: IconItem[] = [
  {
    title: "Olvido de medicamentos",
    description:
      "Las rutinas pueden volverse difíciles de seguir, especialmente cuando hay varios horarios o tratamientos.",
    icon: Bell,
  },
  {
    title: "Pérdida de controles médicos",
    description:
      "Las citas, exámenes y controles se pueden pasar por alto cuando la coordinación depende de muchas personas.",
    icon: CalendarClock,
  },
  {
    title: "Falta de información familiar",
    description:
      "La familia no siempre sabe si una rutina importante ocurrió o si conviene contactar al adulto mayor.",
    icon: Users,
  },
  {
    title: "Tecnología difícil de adoptar",
    description:
      "Muchas aplicaciones tradicionales exigen pantallas, claves, menús y pasos que no siempre son cómodos.",
    icon: PhoneCall,
  },
  {
    title: "Sobrecarga de cuidadores",
    description:
      "Familiares y cuidadores necesitan apoyo simple para organizar rutinas sin aumentar la carga diaria.",
    icon: HeartHandshake,
  },
];

export const solutionSteps = [
  {
    title: "Configura rutinas y contactos",
    description:
      "La familia o cuidador define medicamentos, controles, horarios y personas de contacto.",
  },
  {
    title: "El asistente acompaña por voz",
    description:
      "La visión es que el adulto mayor pueda recibir recordatorios y responder de forma natural.",
  },
  {
    title: "La familia recibe alertas importantes",
    description:
      "Cuando exista una señal relevante, la familia o cuidador podría recibir un aviso oportuno.",
  },
];

export const features: IconItem[] = [
  {
    title: "Recordatorios de medicamentos",
    description:
      "Funcionalidad propuesta para ayudar a seguir horarios y rutinas de tratamiento indicadas por profesionales.",
    icon: Bell,
    tag: "Funcionalidad propuesta",
  },
  {
    title: "Recordatorios de controles médicos",
    description:
      "Pensado para apoyar la organización de citas, exámenes y controles relevantes.",
    icon: CalendarClock,
    tag: "En evaluación",
  },
  {
    title: "Gestión asistida de horas",
    description:
      "Una posibilidad para futuras etapas, orientada a solicitar o agendar horas médicas con apoyo.",
    icon: Stethoscope,
    tag: "Futura etapa",
  },
  {
    title: "Alertas a familiares",
    description:
      "Parte de la visión del producto: enviar avisos relevantes a contactos autorizados.",
    icon: Users,
    tag: "Parte de la visión",
  },
  {
    title: "Acompañamiento por voz",
    description:
      "Una experiencia priorizada para personas que no quieren depender de una aplicación compleja.",
    icon: Mic,
    tag: "Voz primero",
  },
  {
    title: "Historial básico de rutinas",
    description:
      "Registro simple para que familiares o cuidadores puedan revisar eventos importantes.",
    icon: History,
    tag: "En evaluación",
  },
  {
    title: "Integración con dispositivos",
    description:
      "Pensado para futuras etapas con tensiómetro, oxímetro, glucómetro, smartwatch u otros sensores.",
    icon: Watch,
    tag: "Futuro",
  },
  {
    title: "Reportes simples",
    description:
      "Una posible herramienta posterior para familiares, cuidadores o equipos de apoyo.",
    icon: ClipboardList,
    tag: "Posterior",
  },
];

export const differentiators: IconItem[] = [
  {
    title: "Voz primero",
    description: "La interacción ideal sería conversar, escuchar y responder sin navegar pantallas complejas.",
    icon: Mic,
  },
  {
    title: "Pensado para familias",
    description: "Busca reducir incertidumbre y mejorar la coordinación del cuidado a distancia.",
    icon: Home,
  },
  {
    title: "Enfoque preventivo",
    description: "Acompañar rutinas y alertar temprano, sin prometer diagnósticos ni decisiones clínicas.",
    icon: ShieldCheck,
  },
  {
    title: "Construido con usuarios reales",
    description: "La primera fase servirá para validar necesidades antes de desarrollar una solución completa.",
    icon: MessageCircle,
  },
];

export const timeline = [
  { title: "Validación de interés", status: "En curso" },
  { title: "Entrevistas con familias y cuidadores", status: "Próximamente" },
  { title: "Primera prueba piloto", status: "Próximamente" },
  { title: "Versión inicial del asistente", status: "En diseño" },
];

export const plans = [
  {
    name: "Plan Gratis",
    label: "En evaluación",
    items: [
      "Recordatorios básicos.",
      "Registro de un contacto familiar.",
      "Aviso de inicio de piloto.",
      "Funcionalidades limitadas.",
    ],
  },
  {
    name: "Plan Familiar",
    label: "Queremos validarlo contigo",
    items: [
      "Alertas a varios familiares.",
      "Historial de recordatorios.",
      "Seguimiento de rutinas.",
      "Notificaciones por canales digitales.",
    ],
  },
  {
    name: "Plan Cuidado Plus",
    label: "Próximamente",
    items: [
      "Integración futura con dispositivos de salud.",
      "Reportes para cuidadores.",
      "Alertas preventivas.",
      "Panel familiar o cuidador.",
    ],
  },
];

export const faqs = [
  {
    question: "¿Esto reemplaza a un médico?",
    answer:
      "No. CuidaIA está pensada como una herramienta de apoyo y acompañamiento. No realiza diagnósticos, no reemplaza controles médicos y no toma decisiones clínicas.",
  },
  {
    question: "¿El adulto mayor necesita saber usar una app?",
    answer:
      "La visión del producto es priorizar una experiencia simple basada en voz, para que el uso sea lo más natural posible.",
  },
  {
    question: "¿Puede avisar a familiares?",
    answer:
      "Sí, una de las funcionalidades consideradas es enviar alertas o avisos relevantes a familiares o cuidadores.",
  },
  {
    question: "¿Ya está disponible?",
    answer:
      "Aún no. Estamos en etapa de validación y preparando una primera fase piloto con usuarios reales.",
  },
  {
    question: "¿Funciona con dispositivos médicos?",
    answer:
      "La integración con dispositivos de salud es parte de la hoja de ruta futura. Primero queremos validar las necesidades principales de familias, adultos mayores y cuidadores.",
  },
  {
    question: "¿Cuánto costará?",
    answer:
      "Todavía no hay precios definidos. Estamos evaluando un modelo freemium y queremos validarlo con usuarios reales antes de definir planes finales.",
  },
];

export const profileOptions = [
  "Soy familiar de un adulto mayor",
  "Soy adulto mayor",
  "Soy cuidador/a",
  "Trabajo en salud",
  "Trabajo en cuidado de personas mayores",
  "Otro",
];

export const needOptions = [
  "Recordar medicamentos",
  "Recordar controles médicos",
  "Pedir o gestionar horas médicas",
  "Recibir alertas familiares",
  "Acompañamiento por voz",
  "Monitoreo de indicadores de salud en el futuro",
  "Otro",
];

export const pilotOptions = ["Sí", "No", "Tal vez más adelante"];

export const heroStats = [
  { value: "Validación", label: "Etapa actual" },
  { value: "Voz", label: "Interfaz prioritaria" },
  { value: "Familia", label: "Red de apoyo" },
];

export const conceptCards = [
  { icon: Mic, text: "Recordatorio por voz" },
  { icon: Activity, text: "Rutinas importantes" },
  { icon: Users, text: "Avisos a la familia" },
];
