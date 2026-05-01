import { FAQSection } from "./components/FAQSection";
import { FeaturesSection } from "./components/FeaturesSection";
import { Footer } from "./components/Footer";
import { Hero } from "./components/Hero";
import { LeadForm } from "./components/LeadForm";
import { PricingSection } from "./components/PricingSection";
import { ProblemSection } from "./components/ProblemSection";
import { ProjectStatusSection } from "./components/ProjectStatusSection";
import { SolutionSection } from "./components/SolutionSection";
import { TransparencySection } from "./components/TransparencySection";

export default function App() {
  return (
    <div className="min-h-screen bg-care-cream text-care-ink">
      <Hero />
      <main>
        <ProblemSection />
        <SolutionSection />
        <FeaturesSection />
        <ProjectStatusSection />
        <section id="registro" className="section-padding bg-white">
          <div className="mx-auto grid max-w-6xl gap-10 px-5 md:grid-cols-[0.9fr_1.1fr] md:items-start lg:px-8">
            <div>
              <p className="eyebrow">Pre-registro</p>
              <h2 className="section-title">Sé parte de la primera fase</h2>
              <p className="mt-5 text-lg leading-8 text-slate-700">
                Todavía estamos construyendo la solución. Déjanos tus datos y
                te avisaremos cuando abramos la primera etapa de validación con
                familias, cuidadores y adultos mayores.
              </p>
              <div className="mt-6 rounded-lg border border-teal-100 bg-care-mint/55 p-5 text-base leading-7 text-slate-700">
                Queremos construir esto con familias reales, no desde una
                oficina imaginando problemas.
              </div>
            </div>
            <LeadForm />
          </div>
        </section>
        <PricingSection />
        <TransparencySection />
        <FAQSection />
        <section className="section-padding bg-care-blue/45">
          <div className="mx-auto max-w-3xl px-5 text-center lg:px-8">
            <p className="eyebrow justify-center">Piloto próximamente</p>
            <h2 className="section-title">¿Quieres que te avisemos cuando comience el piloto?</h2>
            <p className="mt-5 text-lg leading-8 text-slate-700">
              Déjanos tus datos y te contactaremos cuando abramos la primera
              fase de validación.
            </p>
            <a className="btn-primary mt-8 inline-flex" href="#registro">
              Avísenme cuando inicie el piloto
            </a>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
