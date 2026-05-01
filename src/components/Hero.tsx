import { CheckCircle2, HeartPulse, Mic, ShieldCheck } from "lucide-react";
import heroImage from "../assets/cuidaia-hero.png";
import { badges, conceptCards, heroStats } from "../data/content";

export function Hero() {
  return (
    <header className="relative overflow-hidden bg-gradient-to-b from-care-blue/70 via-care-cream to-white">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-5 lg:px-8" aria-label="Principal">
        <a href="#" className="text-xl font-black text-care-ink">
          Cuida<span className="text-care-teal">IA</span>
        </a>
        <a className="btn-secondary hidden sm:inline-flex" href="#registro">
          Registrar mi interés
        </a>
      </nav>

      <div className="mx-auto grid max-w-6xl gap-10 px-5 pb-16 pt-8 md:grid-cols-[1.05fr_0.95fr] md:items-center lg:px-8 lg:pb-24">
        <div>
          <p className="eyebrow">
            <ShieldCheck className="h-5 w-5" aria-hidden="true" />
            En etapa de validación
          </p>
          <h1 className="mt-5 max-w-4xl text-4xl font-black leading-tight text-care-ink sm:text-5xl lg:text-6xl">
            Estamos creando un asistente de voz con IA para cuidar mejor a los adultos mayores
          </h1>
          <p className="mt-6 max-w-2xl text-xl leading-9 text-slate-700">
            CuidaIA busca ayudar a recordar medicamentos, controles médicos y
            rutinas importantes, manteniendo informada a la familia de forma
            simple y cercana.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a className="btn-primary inline-flex" href="#registro">
              Avísenme cuando inicie el piloto
            </a>
            <a className="btn-secondary inline-flex" href="#estado">
              Quiero participar en la primera fase
            </a>
          </div>
          <div className="mt-8 flex flex-wrap gap-3" aria-label="Características clave">
            {badges.map((badge) => (
              <span key={badge} className="rounded-full border border-teal-100 bg-white px-4 py-2 text-sm font-bold text-care-teal">
                {badge}
              </span>
            ))}
          </div>
          <dl className="mt-10 grid max-w-xl grid-cols-3 gap-3">
            {heroStats.map((stat) => (
              <div key={stat.label} className="rounded-lg bg-white/80 p-4 shadow-sm">
                <dt className="text-sm text-slate-600">{stat.label}</dt>
                <dd className="mt-1 text-lg font-black text-care-ink">{stat.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="relative">
          <div className="rounded-lg border border-white bg-white p-6 shadow-soft">
            <img
              className="mb-5 aspect-[4/3] w-full rounded-lg object-cover"
              src={heroImage}
              alt="Ilustración de un adulto mayor usando un asistente de voz con apoyo familiar"
            />
            <div className="flex items-center gap-4 border-b border-slate-100 pb-5">
              <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-care-mint text-care-teal">
                <Mic className="h-8 w-8" aria-hidden="true" />
              </div>
              <div>
                <p className="text-sm font-bold uppercase tracking-[0.08em] text-care-teal">CuidaIA</p>
                <p className="text-lg font-black text-care-ink">Asistente en preparación</p>
              </div>
            </div>
            <div className="space-y-4 py-6">
              <div className="max-w-[86%] rounded-lg bg-care-blue px-4 py-3 text-base leading-7 text-care-ink">
                Buen día. Hoy tienes un recordatorio importante de salud.
              </div>
              <div className="ml-auto max-w-[82%] rounded-lg bg-care-mint px-4 py-3 text-base leading-7 text-care-ink">
                Ya tomé mi medicamento. Puedes avisarle a mi hija.
              </div>
              <div className="flex items-center gap-3 rounded-lg border border-slate-200 bg-slate-50 p-4">
                <CheckCircle2 className="h-6 w-6 text-care-teal" aria-hidden="true" />
                <p className="text-sm font-bold text-slate-700">Aviso familiar considerado para el piloto</p>
              </div>
            </div>
            <div className="grid gap-3 sm:grid-cols-3">
              {conceptCards.map((item) => (
                <div key={item.text} className="rounded-lg bg-care-cream p-4 text-center">
                  <item.icon className="mx-auto h-6 w-6 text-care-teal" aria-hidden="true" />
                  <p className="mt-2 text-sm font-bold text-care-ink">{item.text}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="absolute -bottom-6 -left-5 hidden rounded-lg bg-care-warm px-5 py-4 font-bold text-care-ink shadow-soft md:block">
            <HeartPulse className="mr-2 inline h-5 w-5" aria-hidden="true" />
            Tecnología simple para cuidar mejor.
          </div>
        </div>
      </div>
    </header>
  );
}
