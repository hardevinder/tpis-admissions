import Image from "next/image";

import { activities } from "@/config/content";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Activities() {
  return (
    <section aria-labelledby="activities-title" className="section">
      <div className="container-x">
        <SectionHeading
          id="activities-title"
          eyebrow="Sports & co-curricular"
          title="Every child gets a stage, a field and a team"
          intro="Beyond the classroom, students build confidence, teamwork and fitness through sport, music and performance."
        />
        <ul className="mt-14 grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-3">
          {activities.map((a) => (
            <li key={a.title} className="reveal group relative overflow-hidden rounded-2xl">
              <div className="relative aspect-[4/3]">
                <Image
                  src={a.image}
                  alt={a.alt}
                  fill
                  sizes="(min-width: 1024px) 33vw, 50vw"
                  placeholder="blur"
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950/85 via-navy-950/10 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 flex items-center gap-2.5 p-4 sm:p-5">
                  <span className="hidden h-9 w-9 items-center justify-center rounded-full bg-white/15 text-gold-300 backdrop-blur-sm sm:inline-flex">
                    <Icon name={a.icon} className="h-4 w-4" />
                  </span>
                  <h3 className="font-sans text-sm font-semibold text-white sm:text-base">{a.title}</h3>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
