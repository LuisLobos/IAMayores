import { AlertTriangle } from "lucide-react";

export function TransparencySection() {
  return (
    <section className="bg-care-teal px-5 py-12 text-white lg:px-8">
      <div className="mx-auto flex max-w-5xl flex-col gap-5 rounded-lg border border-white/20 bg-white/10 p-6 sm:flex-row sm:items-start">
        <AlertTriangle className="h-8 w-8 shrink-0 text-care-warm" aria-hidden="true" />
        <div>
          <h2 className="text-2xl font-black">Transparencia y cuidado responsable</h2>
          <p className="mt-3 text-lg leading-8 text-white/95">
            Esta solución aún no reemplaza atención médica, no realiza
            diagnósticos y no toma decisiones clínicas. Nuestro foco inicial es
            acompañar, recordar, organizar y alertar oportunamente a la familia
            o cuidadores.
          </p>
        </div>
      </div>
    </section>
  );
}
