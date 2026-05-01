import { Check } from "lucide-react";
import { plans } from "../data/content";
import { SectionHeader } from "./SectionHeader";

export function PricingSection() {
  return (
    <section className="section-padding bg-white">
      <div className="mx-auto max-w-6xl px-5 lg:px-8">
        <SectionHeader
          eyebrow="Visión futura"
          title="Posibles planes futuros"
          description="Estamos evaluando un modelo freemium para que las familias puedan comenzar con funcionalidades básicas y luego acceder a herramientas más avanzadas de acompañamiento y seguimiento."
          centered
        />
        <div className="mt-10 grid gap-5 lg:grid-cols-3">
          {plans.map((plan) => (
            <article key={plan.name} className="card flex flex-col">
              <span className="w-fit rounded-full bg-care-blue px-3 py-1 text-xs font-bold uppercase tracking-[0.08em] text-care-ink">
                {plan.label}
              </span>
              <h3 className="mt-5 text-2xl font-black text-care-ink">{plan.name}</h3>
              <p className="mt-3 text-base leading-7 text-slate-700">Sin precios definidos. Queremos validarlo contigo.</p>
              <ul className="mt-6 space-y-3">
                {plan.items.map((item) => (
                  <li key={item} className="flex gap-3 text-base leading-7 text-slate-700">
                    <Check className="mt-1 h-5 w-5 shrink-0 text-care-teal" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <a className="btn-secondary mt-8 inline-flex w-full" href="#registro">
                Me interesa este plan
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
