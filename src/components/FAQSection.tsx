import { faqs } from "../data/content";
import { SectionHeader } from "./SectionHeader";

export function FAQSection() {
  return (
    <section className="section-padding bg-care-cream">
      <div className="mx-auto max-w-5xl px-5 lg:px-8">
        <SectionHeader
          eyebrow="Preguntas frecuentes"
          title="Dudas importantes antes de participar"
          centered
        />
        <div className="mt-10 divide-y divide-slate-200 rounded-lg border border-slate-200 bg-white">
          {faqs.map((faq) => (
            <details key={faq.question} className="group p-6">
              <summary className="cursor-pointer list-none text-lg font-black text-care-ink focus:outline-none focus:ring-4 focus:ring-care-mint">
                <span className="flex items-center justify-between gap-4">
                  {faq.question}
                  <span className="text-2xl text-care-teal group-open:rotate-45">+</span>
                </span>
              </summary>
              <p className="mt-4 text-base leading-7 text-slate-700">{faq.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
