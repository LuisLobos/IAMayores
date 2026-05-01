import { problems } from "../data/content";
import { SectionHeader } from "./SectionHeader";

export function ProblemSection() {
  return (
    <section className="section-padding bg-white">
      <div className="mx-auto max-w-6xl px-5 lg:px-8">
        <SectionHeader
          eyebrow="El problema"
          title="Cuidar a distancia exige coordinación, calma y herramientas simples"
          description="Muchos adultos mayores olvidan medicamentos o citas médicas, las familias no siempre pueden estar presentes y las aplicaciones tradicionales suelen ser demasiado complejas para el día a día."
        />
        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-5">
          {problems.map((problem) => (
            <article key={problem.title} className="card">
              <problem.icon className="h-8 w-8 text-care-teal" aria-hidden="true" />
              <h3 className="mt-5 text-lg font-black text-care-ink">{problem.title}</h3>
              <p className="mt-3 text-base leading-7 text-slate-700">{problem.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
