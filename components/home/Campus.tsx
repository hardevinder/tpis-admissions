import Image from "next/image";

import { facilities } from "@/config/content";
import { school } from "@/config/school";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Campus() {
  return (
    <section id="campus" aria-labelledby="campus-title" className="section bg-sand/60">
      <div className="container-x">
        <SectionHeading
          id="campus-title"
          eyebrow="Campus & facilities"
          title="Room to learn, room to play"
          intro={`Our Ramgarh campus spans ${school.campus.areaSqM.toLocaleString("en-IN")} sq m, with ${school.campus.classrooms} classrooms, ${school.campus.labs} laboratories including a computer lab, and open fields for sport.`}
        />
        <ul className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {facilities.map((f) => (
            <li key={f.title} className="reveal card group overflow-hidden">
              <div className="relative aspect-[3/2] overflow-hidden">
                <Image
                  src={f.image}
                  alt={f.alt}
                  fill
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  placeholder="blur"
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                />
              </div>
              <div className="flex gap-4 p-6">
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-royal-50 text-royal-600">
                  <Icon name={f.icon} className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="font-sans text-lg font-semibold">{f.title}</h3>
                  <p className="mt-1.5 text-[0.95rem] leading-relaxed text-muted">{f.text}</p>
                </div>
              </div>
            </li>
          ))}
        </ul>
        <p className="mt-8 text-sm text-muted">
          Campus figures are from the school&apos;s CBSE public disclosure. For transport and other services, please ask
          the admission office.
        </p>
      </div>
    </section>
  );
}
