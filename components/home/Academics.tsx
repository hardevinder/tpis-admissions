import Image from "next/image";
import { Check } from "lucide-react";

import { academicStages, curriculumHighlights } from "@/config/content";
import { school } from "@/config/school";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Academics() {
  return (
    <section id="academics" aria-labelledby="academics-title" className="section">
      <div className="container-x">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_1fr] lg:items-end">
          <SectionHeading
            id="academics-title"
            eyebrow="Academic programmes"
            title="A clear path from first steps to board exams"
            intro={`A ${school.board} curriculum in English, with equal emphasis on Hindi — taught with patience in the early years and with rigour as children grow.`}
          />
          <ul className="reveal grid gap-3 text-[0.95rem] text-ink">
            {curriculumHighlights.map((h) => (
              <li key={h} className="flex gap-3">
                <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-leaf-100 text-leaf-700">
                  <Check className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
                {h}
              </li>
            ))}
          </ul>
        </div>

        <div className="reveal swipe mt-10 gap-6 sm:mt-14 sm:grid lg:grid-cols-3">
          {academicStages.map((stage) => (
            <article key={stage.name} className="card group overflow-hidden transition-shadow hover:shadow-lift">
              <div className="relative aspect-[16/10] overflow-hidden">
                <Image
                  src={stage.image}
                  alt={stage.alt}
                  fill
                  sizes="(min-width: 1024px) 33vw, 100vw"
                  placeholder="blur"
                  className="object-cover object-[center_15%] transition-transform duration-700 group-hover:scale-[1.03]"
                />
              </div>
              <div className="p-6 sm:p-7">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-saffron-700">{stage.classes}</p>
                <h3 className="mt-2 text-2xl">{stage.name}</h3>
                <p className="mt-3 text-[0.95rem] leading-relaxed text-muted">{stage.text}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
