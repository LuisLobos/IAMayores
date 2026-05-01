import { timeline } from "../data/content";
import { SectionHeader } from "./SectionHeader";

export function ProjectStatusSection() {
  return (
    <section id="estado" className="section-padding bg-care-cream">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 lg:grid-cols-[0.9fr_1.1fr] lg:items-start lg:px-8">
        <div>
          <SectionHeader
            eyebrow="Estado del proyecto"
            title="Estamos construyendo la primera versión"
            description="CuidaIA está en etapa de validación. Antes de desarrollar una solución completa, queremos conversar con familias, cuidadores y adultos mayores para entender mejor sus necesidades reales."
          />
          <p className="mt-5 text-lg leading-8 text-slate-700">
            Por eso estamos abriendo un pre-registro para quienes quieran ser
            avisados cuando iniciemos la primera fase.
          </p>
        </div>
        <ol className="space-y-4">
          {timeline.map((item, index) => (
            <li key={item.title} className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-care-blue text-base font-black text-care-ink">
                    {index + 1}
                  </span>
                  <h3 className="text-lg font-black text-care-ink">{item.title}</h3>
                </div>
                <span className="w-fit rounded-full bg-care-mint px-4 py-2 text-sm font-bold text-care-teal">
                  {item.status}
                </span>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
