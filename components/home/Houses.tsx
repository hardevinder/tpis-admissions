import Image from "next/image";

import { houses } from "@/config/content";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Houses() {
  return (
    <section aria-labelledby="houses-title" className="section bg-sand/60">
      <div className="container-x">
        <SectionHeading
          id="houses-title"
          eyebrow="The house system"
          title="Four houses, one school spirit"
          intro="Every student belongs to a house. Through assemblies, sport and competitions, houses teach teamwork, leadership and healthy competition — and each stands for a value we hope every child carries for life."
          align="center"
        />
        <ul className="mt-10 grid grid-cols-2 gap-3 sm:mt-14 sm:gap-5 lg:grid-cols-4">
          {houses.map((h) => (
            <li key={h.name} className="reveal card overflow-hidden">
              <div className="flex flex-col items-start gap-3 p-4 sm:flex-row sm:items-center sm:gap-4 sm:p-5" style={{ backgroundColor: h.swatch, color: h.ink }}>
                <Image
                  src={h.image}
                  alt={`${h.name} emblem`}
                  width={72}
                  height={72}
                  className="h-16 w-16 rounded-xl bg-white/90 object-contain p-1 shadow-sm"
                />
                <div>
                  <h3 className="font-display text-xl" style={{ color: h.ink }}>
                    {h.name}
                  </h3>
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] opacity-85">{h.colour}</p>
                </div>
              </div>
              <p className="p-4 text-sm sm:p-5 sm:text-[0.95rem] leading-relaxed text-muted">{h.value}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
