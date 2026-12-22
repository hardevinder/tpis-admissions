import { Plus } from "lucide-react";

import { faqs } from "@/config/content";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Faq() {
  return (
    <section id="faq" aria-labelledby="faq-title" className="section">
      <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
        <SectionHeading
          id="faq-title"
          eyebrow="FAQs"
          title="Questions parents often ask"
          intro="Can't find your answer? Call or WhatsApp the admission office — we're happy to help."
        />
        <div className="divide-y divide-line border-y border-line">
          {faqs.map((f) => (
            <details key={f.q} className="group">
              <summary className="flex min-h-14 cursor-pointer items-center justify-between gap-6 py-5 text-left font-semibold text-navy-900 hover:text-saffron-700">
                <span>{f.q}</span>
                <Plus
                  className="h-5 w-5 shrink-0 text-saffron-600 transition-transform duration-200 group-open:rotate-45"
                  aria-hidden="true"
                />
              </summary>
              <p className="pb-6 pr-10 text-[0.95rem] leading-relaxed text-muted">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
