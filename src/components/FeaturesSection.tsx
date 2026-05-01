import { features } from "../data/content";
import { SectionHeader } from "./SectionHeader";

export function FeaturesSection() {
  return (
    <section className="section-padding bg-white">
      <div className="mx-auto max-w-6xl px-5 lg:px-8">
        <SectionHeader
          eyebrow="Visión del producto"
          title="Funcionalidades propuestas para validar con usuarios reales"
          description="Estas funcionalidades forman parte de la visión de CuidaIA. La primera fase servirá para priorizar qué problema duele más y qué solución aporta más valor."
          centered
        />
        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => (
            <article key={feature.title} className="card">
              <span className="inline-flex rounded-full bg-care-mint px-3 py-1 text-xs font-bold uppercase tracking-[0.08em] text-care-teal">
                {feature.tag}
              </span>
              <feature.icon className="mt-5 h-8 w-8 text-care-teal" aria-hidden="true" />
              <h3 className="mt-4 text-lg font-black text-care-ink">{feature.title}</h3>
              <p className="mt-3 text-base leading-7 text-slate-700">{feature.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
