import { differentiators, solutionSteps } from "../data/content";
import { SectionHeader } from "./SectionHeader";

export function SolutionSection() {
  return (
    <section className="section-padding bg-care-blue/40">
      <div className="mx-auto max-w-6xl px-5 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <SectionHeader
            eyebrow="La solución propuesta"
            title="Una experiencia pensada para personas, no para expertos en tecnología"
            description="CuidaIA se está diseñando como un asistente simple que pueda acompañar rutinas importantes por voz, informar a la familia y crecer progresivamente a partir de validación real."
          />
          <div className="grid gap-4">
            {solutionSteps.map((step, index) => (
              <article key={step.title} className="rounded-lg border border-white bg-white p-6 shadow-sm">
                <div className="flex gap-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-care-teal text-lg font-black text-white">
                    {index + 1}
                  </span>
                  <div>
                    <h3 className="text-xl font-black text-care-ink">{step.title}</h3>
                    <p className="mt-2 text-base leading-7 text-slate-700">{step.description}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {differentiators.map((item) => (
            <article key={item.title} className="rounded-lg bg-white p-6 shadow-sm">
              <item.icon className="h-8 w-8 text-care-teal" aria-hidden="true" />
              <h3 className="mt-4 text-lg font-black text-care-ink">{item.title}</h3>
              <p className="mt-3 text-base leading-7 text-slate-700">{item.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
